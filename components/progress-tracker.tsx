"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"
import type { Question } from "@/lib/types"
import { ImanOMeter } from "./iman-o-meter"

interface ProgressTrackerProps {
  currentQuestion: number
  totalQuestions: number
  answers: Record<number, string>
  questions: Question[]
  barakahPoints: number
  totalPossiblePoints: number
}

export function ProgressTracker({
  currentQuestion,
  totalQuestions,
  answers,
  questions,
  barakahPoints,
  totalPossiblePoints,
}: ProgressTrackerProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Calculate correct answers
  const correctAnswers = Object.entries(answers).filter(([id, answer]) => {
    const question = questions.find((q) => q.id === Number.parseInt(id))
    return question?.correctAnswer === answer
  }).length

  // Calculate percentage complete
  const percentComplete = Math.round((Object.keys(answers).length / totalQuestions) * 100)

  // Calculate percentage correct of answered questions
  const percentCorrect =
    Object.keys(answers).length > 0 ? Math.round((correctAnswers / Object.keys(answers).length) * 100) : 0

  return (
    <div className="fixed bottom-4 right-4 z-20">
      <Card className={`bg-slate-800 border-slate-700 transition-all duration-300 ${isExpanded ? "w-64" : "w-auto"}`}>
        <CardContent className="p-3">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" className="p-1 h-auto" onClick={() => setIsExpanded(!isExpanded)}>
              {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </Button>
            <div className="text-sm text-amber-500 font-medium">
              {currentQuestion}/{totalQuestions}
            </div>
          </div>

          {isExpanded && (
            <div className="mt-3 space-y-2 text-sm">
              <ImanOMeter score={barakahPoints} maxScore={totalPossiblePoints} size="sm" showLabel={true} />

              <div className="flex justify-between">
                <span className="text-slate-300">Barakah Points:</span>
                <span className="text-amber-500">
                  {barakahPoints}/{totalPossiblePoints}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Questions Answered:</span>
                <span>
                  {Object.keys(answers).length}/{questions.length} ({percentComplete}%)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Correct Answers:</span>
                <span>
                  {correctAnswers}/{Object.keys(answers).length} ({percentCorrect}%)
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
