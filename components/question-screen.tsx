"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import type { Question } from "@/lib/types"
import { afterlifeStages } from "@/lib/stages"
import * as LucideIcons from "lucide-react"
import { ImanOMeter } from "./iman-o-meter"
import { AnimatePresence, motion } from "framer-motion"

interface QuestionScreenProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  onAnswer: (questionId: number, answer: string) => void
  imanPercentage: number
}

export function QuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  imanPercentage,
}: QuestionScreenProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [showExplanation, setShowExplanation] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  // Get current stage info
  const stageInfo = afterlifeStages.find((s) => s.id === question.stage)

  // Dynamic icon component renderer
  const renderIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons]
    return IconComponent ? <IconComponent className="h-4 w-4" /> : null
  }

  const handleSubmit = () => {
    if (!selectedAnswer) return

    const correct = selectedAnswer === question.correctAnswer
    setIsCorrect(correct)
    setShowExplanation(true)
  }

  const handleContinue = () => {
    onAnswer(question.id, selectedAnswer)
    setSelectedAnswer("")
    setShowExplanation(false)
    setIsCorrect(null)
  }

  return (
    <Card className="w-full bg-slate-800 border-slate-700 text-white">
      <CardHeader className="border-b border-slate-700">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <div className="bg-amber-500/20 p-1 rounded-full text-amber-500">
              {stageInfo && renderIcon(stageInfo.icon)}
            </div>
            <span>{stageInfo?.title}</span>
          </div>
          <div className="w-32">
            <ImanOMeter percentage={imanPercentage} size="sm" showLabel={false} />
          </div>
        </div>
        <div className="flex justify-between items-center text-sm text-slate-400 mb-2">
          <div>
            Question {questionNumber} of {totalQuestions}
          </div>
        </div>
        <Progress value={(questionNumber / totalQuestions) * 100} className="h-2 bg-slate-700" />
      </CardHeader>
      <CardContent className="pt-6" style={{ height: "400px", overflow: "auto" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <CardTitle className="text-xl mb-6 text-white">{question.text}</CardTitle>

            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} className="space-y-3">
              {question.options.map((option, index) => (
                <motion.div
                  key={option.value}
                  className="flex items-start space-x-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                >
                  <RadioGroupItem
                    value={option.value}
                    id={option.value}
                    disabled={showExplanation}
                    className="border-slate-500 text-amber-500"
                  />
                  <Label htmlFor={option.value} className="text-base font-normal leading-relaxed cursor-pointer">
                    {option.label}
                  </Label>
                </motion.div>
              ))}
            </RadioGroup>

            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`mt-6 p-4 rounded-md ${
                    isCorrect ? "bg-green-900/30 border border-green-800" : "bg-red-900/30 border border-red-800"
                  }`}
                >
                  <p className="font-medium mb-2">{isCorrect ? "✓ Correct" : "✗ Incorrect"}</p>
                  <p className="text-slate-300">{question.explanation}</p>
                  {question.reference && <p className="mt-2 text-sm text-slate-400">{question.reference}</p>}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </CardContent>
      <CardFooter className="border-t border-slate-700 pt-4">
        <AnimatePresence mode="wait">
          {!showExplanation ? (
            <motion.div
              key="submit"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <Button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white disabled:bg-slate-700"
              >
                Submit Answer
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="continue"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <Button onClick={handleContinue} className="w-full bg-slate-600 hover:bg-slate-700 text-white">
                Continue to Next Question
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardFooter>
    </Card>
  )
}
