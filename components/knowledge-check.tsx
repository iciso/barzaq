"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle, XCircle, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useSound } from "./use-sound"
import { ImanOMeter } from "./iman-o-meter"
import type { Question } from "@/lib/types"

interface ImanCheckProps {
  questions: Question[]
  onAnswer: (questionId: number, answer: string, isCorrect: boolean) => void
  onComplete: (score: number) => void
  imanPercentage?: number
  stage?: string
  soundEnabled?: boolean
}

export function KnowledgeCheck({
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

  const currentQuestion = questions[currentQuestionIndex]

  const playCorrect = useSound("/sounds/correct.mp3", { enabled: soundEnabled })
  const playIncorrect = useSound("/sounds/incorrect.mp3", { enabled: soundEnabled })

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
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-amber-500">Iman Check: {stage}</CardTitle>
        <div className="text-sm text-slate-300">
          Question {currentQuestionIndex + 1} of {questions.length}
        </div>
        <div className="flex justify-center mt-4">
          <ImanOMeter percentage={imanPercentage} showLabel={true} size="small" />
        </div>
      </CardHeader>

      <CardContent
        className="space-y-6 overflow-y-auto transition-all duration-500 ease-in-out"
        style={{ height: "400px" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pt-6"
          >
            <div className="text-lg font-medium mb-4">{currentQuestion.text}</div>

            <RadioGroup value={selectedOption || ""} className="space-y-3">
              {currentQuestion.options.map((option) => (
                <div
                  key={option.value}
                  className={`flex items-center space-x-2 p-3 rounded-md cursor-pointer transition-colors duration-200
                    ${isAnswered && option.value === currentQuestion.correctAnswer ? "bg-green-900/30 border border-green-500/50" : ""}
                    ${isAnswered && selectedOption === option.value && option.value !== currentQuestion.correctAnswer ? "bg-red-900/30 border border-red-500/50" : ""}
                    ${!isAnswered ? "hover:bg-slate-700" : ""}
                    ${selectedOption === option.value && !isAnswered ? "bg-slate-700" : ""}
                  `}
                  onClick={() => handleOptionSelect(option.value)}
                >
                  <RadioGroupItem
                    value={option.value}
                    id={`option-${currentQuestionIndex}-${option.value}`}
                    disabled={isAnswered}
                    className="text-amber-500"
                  />
                  <Label htmlFor={`option-${currentQuestionIndex}-${option.value}`} className="flex-1 cursor-pointer">
                    {/* Ensure option.label is a string, not a React element that might contain buttons */}
                    {typeof option.label === "string" ? option.label : "Option"}
                  </Label>

                  {isAnswered && option.value === currentQuestion.correctAnswer && (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  )}

                  {isAnswered && selectedOption === option.value && option.value !== currentQuestion.correctAnswer && (
                    <XCircle className="h-5 w-5 text-red-500" />
                  )}
                </div>
              ))}
            </RadioGroup>

            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-700 p-4 rounded-md mt-4"
              >
                <h3 className="font-semibold text-amber-400 mb-2">Explanation</h3>
                <p className="text-sm text-slate-300">
                  {/* Ensure explanation is a string, not a React element that might contain buttons */}
                  {typeof currentQuestion.explanation === "string"
                    ? currentQuestion.explanation
                    : "Explanation not available"}
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </CardContent>

      <CardFooter className="flex justify-between">
        <div className="text-sm text-slate-400">
          Score: {score}/{currentQuestionIndex + (isAnswered ? 1 : 0)}
        </div>

        {isAnswered ? (
          <Button onClick={handleNext} className="bg-amber-600 hover:bg-amber-700 text-white">
            {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Complete"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            className="bg-amber-600 hover:bg-amber-700 text-white"
            disabled={selectedOption === null}
          >
            Submit Answer
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
