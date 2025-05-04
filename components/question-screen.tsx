"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import type { Question } from "@/lib/types"
import { afterlifeStages } from "@/lib/stages"
import * as LucideIcons from "lucide-react"
import { ImanOMeter } from "@/components/iman-o-meter"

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

  // Get current stage info
  const stageInfo = afterlifeStages.find((s) => s.id === question.stage)

  // Dynamic icon component renderer
  const renderIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons]
    return IconComponent ? <IconComponent className="h-4 w-4" /> : null
  }

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader>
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
        <CardTitle className="mt-4 text-xl">{question.text}</CardTitle>
        {question.source && (
          <CardDescription className="text-slate-400 text-sm italic">Source: {question.source}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {!showExplanation ? (
          <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} className="space-y-3">
            {question.options.map((option) => (
              <div key={option.value} className="flex items-center space-x-2 bg-slate-700 p-3 rounded-md">
                <RadioGroupItem value={option.value} id={option.value} className="text-amber-500 border-slate-500" />
                <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        ) : (
          <div className={`p-4 rounded-md ${isCorrect ? "bg-green-900/30" : "bg-red-900/30"}`}>
            <h3 className={`font-semibold mb-2 ${isCorrect ? "text-green-400" : "text-red-400"}`}>
              {isCorrect ? "Correct!" : "Incorrect"}
            </h3>
            <p className="mb-3">{question.explanation}</p>
            {question.reference && <div className="text-sm text-slate-400 italic">{question.reference}</div>}
          </div>
        )}
      </CardContent>
      <CardFooter>
        {!showExplanation ? (
          <Button
            onClick={handleSubmit}
            disabled={!selectedAnswer}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white disabled:bg-slate-700"
          >
            Submit Answer
          </Button>
        ) : (
          <Button onClick={handleContinue} className="w-full bg-slate-600 hover:bg-slate-700 text-white">
            Continue
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
