"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useSound } from "./use-sound"
import type { Question } from "@/lib/types"

interface ImanCheckProps {
  questions: Question[]
  onAnswer: (questionId: number, answer: string, isCorrect: boolean) => void
  onComplete: (score: number) => void
  imanPercentage?: number
  stage?: string
  soundEnabled?: boolean
}

export function ImanCheck({
  questions,
  onAnswer,
  onComplete,
  imanPercentage = 50,
  stage = "Current Stage",
  soundEnabled = false,
}: ImanCheckProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [showExplanation, setShowExplanation] = useState(false)
  const playCorrect = useSound("/sounds/correct.mp3", { enabled: soundEnabled })
  const playIncorrect = useSound("/sounds/incorrect.mp3", { enabled: soundEnabled })
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isComplete, setIsComplete] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const initialImanPercentage = 50

  const currentQuestion = questions[currentQuestionIndex]

  const handleOptionSelect = (value: string) => {
    if (!isAnswered) {
      setSelectedOption(value)
    }
  }

  const handleSubmit = () => {
    if (selectedOption === null || isAnswered) return

    const isCorrect = selectedOption === currentQuestion.correctAnswer

    if (isCorrect) {
      setScore(score + 1)
      if (soundEnabled) playCorrect()
    } else {
      if (soundEnabled) playIncorrect()
    }

    // Call the parent component's onAnswer function
    onAnswer(currentQuestion.id, selectedOption, isCorrect)

    setIsAnswered(true)
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedOption(null)
      setIsAnswered(false)
      setShowExplanation(false)
    } else {
      // Calculate final score as a percentage
      const finalScore = Math.round((score / questions.length) * 100)
      onComplete(finalScore)
    }
  }

  const handleSelectAnswer = (answer: string) => {
    setSelectedAnswer(answer)
  }

  const handleNextQuestion = () => {
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer

    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1)
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedAnswer(null)
    } else {
      setIsComplete(true)
    }
  }

  const getScoreMessage = (correct: number, total: number) => {
    const percentage = (correct / total) * 100
    if (percentage >= 80) {
      return "Excellent understanding!"
    } else if (percentage >= 60) {
      return "Good job, keep learning!"
    } else {
      return "Keep practicing to improve!"
    }
  }

  // If there are no questions, show a message
  if (!questions || questions.length === 0) {
    return (
      <Card className="w-full bg-slate-800 text-white border-slate-700">
        <CardContent className="p-8 text-center">
          <p>No questions available for this stage.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-4xl mx-auto">
      <Card className="bg-slate-800 text-white border-slate-700">
        <CardHeader className="border-b border-slate-700 pb-4">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl text-amber-500">{stage} Knowledge Check</CardTitle>
              <CardDescription className="text-slate-300">
                Test your understanding of {stage.toLowerCase()}
              </CardDescription>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-sm text-slate-400 mb-1">Iman Level</p>
              <div className="h-4 w-32 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-amber-500"
                  initial={{ width: `${initialImanPercentage}%` }}
                  animate={{ width: `${imanPercentage}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-1">{imanPercentage}%</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {!isComplete ? (
                <motion.div
                  key={`question-${currentQuestionIndex}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-xl mb-2 font-medium">
                    {currentQuestionIndex + 1}. {currentQuestion.text}
                  </p>

                  <div className="space-y-3 mt-4">
                    {currentQuestion.options.map((option) => (
                      <motion.div
                        key={option.value}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: option.value.charCodeAt(0) * 0.1 - 9.7 }} // Staggered delay based on option letter
                      >
                        <Button
                          className={`w-full justify-start text-left p-4 h-auto ${
                            selectedAnswer === option.value
                              ? option.value === currentQuestion.correctAnswer
                                ? "bg-green-600 hover:bg-green-700 text-white"
                                : "bg-red-600 hover:bg-red-700 text-white"
                              : "bg-slate-700 hover:bg-slate-600 text-white"
                          }`}
                          onClick={() => handleSelectAnswer(option.value)}
                          disabled={selectedAnswer !== null}
                        >
                          <div className="flex items-start">
                            <div className="font-bold mr-2">{option.value.toUpperCase()}.</div>
                            <div>{option.label}</div>
                          </div>
                        </Button>
                      </motion.div>
                    ))}
                  </div>

                  {selectedAnswer && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-6 p-4 rounded-md ${
                        selectedAnswer === currentQuestion.correctAnswer ? "bg-green-800/30" : "bg-red-800/30"
                      }`}
                    >
                      <h4 className="font-semibold mb-2">
                        {selectedAnswer === currentQuestion.correctAnswer ? "Correct!" : "Incorrect"}
                      </h4>
                      <p>{currentQuestion.explanation}</p>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="completion"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center p-6"
                >
                  <div className="inline-flex items-center justify-center rounded-full bg-amber-500/20 p-6 mb-4">
                    <CheckCircle className="h-12 w-12 text-amber-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-amber-500 mb-2">Knowledge Check Complete!</h3>
                  <p className="text-slate-300 mb-4">
                    You scored {correctAnswers} out of {questions.length} questions.
                  </p>
                  <div className="h-4 w-48 mx-auto bg-slate-700 rounded-full overflow-hidden mb-4">
                    <motion.div
                      className="h-full bg-amber-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${(correctAnswers / questions.length) * 100}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />
                  </div>
                  <p className="text-slate-400 mb-6">{getScoreMessage(correctAnswers, questions.length)}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </CardContent>

        <CardFooter className="border-t border-slate-700 pt-4 flex justify-between items-center">
          <div>
            {!isComplete && (
              <p className="text-sm text-slate-400">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
            )}
          </div>
          <div>
            {selectedAnswer && !isComplete && (
              <Button onClick={handleNextQuestion} className="bg-amber-600 hover:bg-amber-700 text-white">
                {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Complete"}
              </Button>
            )}
            {isComplete && (
              <Button onClick={() => onComplete(correctAnswers)} className="bg-amber-600 hover:bg-amber-700 text-white">
                Continue Journey <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
