"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useSound } from "./use-sound"

interface LearningQuestion {
  id: string | number
  text: string
  options: { value: string; label: string }[]
  correctAnswer: string
  explanation: string
  reference?: string
  source?: string
  sourceUrl?: string
  evidenceStatus?: "needs-review" | "source-linked" | "reviewed" | "illustrative"
}

interface ImanCheckProps {
  questions: LearningQuestion[]
  onAnswer?: (questionId: string | number, answer: string, isCorrect: boolean) => void
  onComplete: (scorePercentage: number) => void
  stage?: string
  soundEnabled?: boolean
  /** Kept temporarily for compatibility with the legacy introductory screen. Not a measure of faith. */
  initialImanPercentage?: number
}

export function ImanCheck({
  questions,
  onAnswer,
  onComplete,
  stage = "Current Stage",
  soundEnabled = false,
}: ImanCheckProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isComplete, setIsComplete] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const playCorrect = useSound("/sounds/correct.mp3", { enabled: soundEnabled })
  const playIncorrect = useSound("/sounds/incorrect.mp3", { enabled: soundEnabled })

  const currentQuestion = questions[currentQuestionIndex]

  if (!questions || questions.length === 0) {
    return (
      <Card className="w-full bg-slate-800 text-white border-slate-700">
        <CardContent className="p-8 text-center">
          <p>No questions are available for this chapter yet.</p>
        </CardContent>
      </Card>
    )
  }

  const handleNext = () => {
    if (selectedAnswer === null || !currentQuestion) return
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer
    const nextCorrectAnswers = correctAnswers + (isCorrect ? 1 : 0)

    onAnswer?.(currentQuestion.id, selectedAnswer, isCorrect)
    if (isCorrect) playCorrect()
    else playIncorrect()

    if (currentQuestionIndex < questions.length - 1) {
      setCorrectAnswers(nextCorrectAnswers)
      setCurrentQuestionIndex((index) => index + 1)
      setSelectedAnswer(null)
    } else {
      setCorrectAnswers(nextCorrectAnswers)
      setIsComplete(true)
    }
  }

  const scorePercentage = Math.round((correctAnswers / questions.length) * 100)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-4xl mx-auto">
      <Card className="bg-slate-800 text-white border-slate-700">
        <CardHeader className="border-b border-slate-700 pb-4">
          <CardTitle className="text-2xl text-amber-500">{stage} Knowledge Check</CardTitle>
          <CardDescription className="text-slate-300">
            Check what you have learned. Your result measures this quiz, not your faith or spiritual standing.
          </CardDescription>
          {!isComplete && (
            <div className="pt-2">
              <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
                <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% complete</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={currentQuestionIndex + 1}>
                <div className="h-full bg-amber-500 transition-all" style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }} />
              </div>
            </div>
          )}
        </CardHeader>

        <CardContent className="pt-6">
          <AnimatePresence mode="wait">
            {!isComplete ? (
              <motion.div key={String(currentQuestion.id)} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                <p className="text-xl mb-5 font-medium">{currentQuestion.text}</p>
                <div className="space-y-3">
                  {currentQuestion.options.map((option) => {
                    const selected = selectedAnswer === option.value
                    return (
                      <Button
                        key={option.value}
                        type="button"
                        aria-pressed={selected}
                        className={`w-full justify-start text-left p-4 h-auto whitespace-normal ${selected ? "bg-amber-600 hover:bg-amber-700 text-white" : "bg-slate-700 hover:bg-slate-600 text-white"}`}
                        onClick={() => setSelectedAnswer(option.value)}
                        disabled={selectedAnswer !== null}
                      >
                        <span className="font-bold mr-2 shrink-0">{option.value.toUpperCase()}.</span>
                        <span>{option.label}</span>
                      </Button>
                    )
                  })}
                </div>

                {selectedAnswer !== null && (
                  <div className={`mt-6 p-4 rounded-md ${selectedAnswer === currentQuestion.correctAnswer ? "bg-green-900/30" : "bg-amber-900/30"}`}>
                    <h4 className="font-semibold mb-2">
                      {selectedAnswer === currentQuestion.correctAnswer ? "Correct" : "Let's learn from this"}
                    </h4>
                    <p className="text-slate-200">{currentQuestion.explanation}</p>
                    {currentQuestion.reference && <p className="text-sm text-slate-300 mt-3">{currentQuestion.reference}</p>}
                    {currentQuestion.source && <p className="text-xs text-slate-400 mt-1">Source: {currentQuestion.source}</p>}
                    {currentQuestion.sourceUrl && <a href={currentQuestion.sourceUrl} target="_blank" rel="noreferrer" className="inline-block text-sm text-sky-300 underline mt-2">Open cited source</a>}
                    {currentQuestion.evidenceStatus === "needs-review" && <p className="text-xs text-amber-300 mt-3">Editorial note: this material is awaiting source verification.</p>}
                    {currentQuestion.evidenceStatus === "source-linked" && <p className="text-xs text-slate-400 mt-3">Editorial note: a source is linked; independent scholarly review may still be required.</p>}
                    {currentQuestion.evidenceStatus === "illustrative" && <p className="text-xs text-slate-400 mt-3">Educational illustration only; not a literal description of the unseen.</p>}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div key="completion" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-6">
                <div className="inline-flex items-center justify-center rounded-full bg-amber-500/20 p-6 mb-4">
                  <CheckCircle className="h-12 w-12 text-amber-500" />
                </div>
                <h3 className="text-2xl font-bold text-amber-500 mb-2">Knowledge Check Complete</h3>
                <p className="text-slate-300 mb-4">You answered {correctAnswers} of {questions.length} questions correctly.</p>
                <p className="text-slate-400">This score reflects knowledge demonstrated in this activity only.</p>
                <div className="h-3 w-48 mx-auto bg-slate-700 rounded-full overflow-hidden mt-5">
                  <div className="h-full bg-amber-500" style={{ width: `${scorePercentage}%` }} />
                </div>
                <p className="text-amber-300 mt-2 font-semibold">{scorePercentage}%</p>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>

        <CardFooter className="border-t border-slate-700 pt-4 flex justify-end">
          {!isComplete && selectedAnswer !== null && (
            <Button onClick={handleNext} className="bg-amber-600 hover:bg-amber-700 text-white">
              {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Complete Chapter"} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          {isComplete && (
            <Button onClick={() => onComplete(scorePercentage)} className="bg-amber-600 hover:bg-amber-700 text-white">
              Continue Journey <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  )
}
