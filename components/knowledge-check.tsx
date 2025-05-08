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

interface KnowledgeCheckQuestion {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface KnowledgeCheckProps {
  questions: KnowledgeCheckQuestion[]
  onComplete: (score: number) => void
  stage: string
  soundEnabled?: boolean
  initialImanPercentage?: number
}

export function KnowledgeCheck({
  questions,
  onComplete,
  stage,
  soundEnabled = false,
  initialImanPercentage = 50,
}: KnowledgeCheckProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [showExplanation, setShowExplanation] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]

  const playCorrect = useSound("/sounds/correct.mp3")
  const playIncorrect = useSound("/sounds/incorrect.mp3")

  const handleOptionSelect = (index: number) => {
    if (!isAnswered) {
      setSelectedOption(index)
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

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-amber-500">Knowledge Check: {stage}</CardTitle>
        <div className="text-sm text-slate-300">
          Question {currentQuestionIndex + 1} of {questions.length}
        </div>
        <div className="flex justify-center mt-4">
          <ImanOMeter percentage={initialImanPercentage} showLabel={true} size="small" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="text-lg font-medium mb-4">{currentQuestion.question}</div>

        <RadioGroup value={selectedOption?.toString()} className="space-y-3">
          {currentQuestion.options.map((option, index) => (
            <div
              key={index}
              className={`flex items-center space-x-2 p-3 rounded-md cursor-pointer
                ${isAnswered && index === currentQuestion.correctAnswer ? "bg-green-900/30 border border-green-500/50" : ""}
                ${isAnswered && selectedOption === index && index !== currentQuestion.correctAnswer ? "bg-red-900/30 border border-red-500/50" : ""}
                ${!isAnswered ? "hover:bg-slate-700" : ""}
                ${selectedOption === index && !isAnswered ? "bg-slate-700" : ""}
              `}
              onClick={() => handleOptionSelect(index)}
            >
              <RadioGroupItem
                value={index.toString()}
                id={`option-${index}`}
                disabled={isAnswered}
                className="text-amber-500"
              />
              <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                {option}
              </Label>

              {isAnswered && index === currentQuestion.correctAnswer && (
                <CheckCircle className="h-5 w-5 text-green-500" />
              )}

              {isAnswered && selectedOption === index && index !== currentQuestion.correctAnswer && (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
            </div>
          ))}
        </RadioGroup>

        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-slate-700 p-4 rounded-md mt-4"
            >
              <h3 className="font-semibold text-amber-400 mb-2">Explanation</h3>
              <p className="text-sm text-slate-300">{currentQuestion.explanation}</p>
            </motion.div>
          )}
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
