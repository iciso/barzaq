"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Question } from "@/lib/types"
import { ImanOMeter } from "./iman-o-meter"

interface ResultScreenProps {
  imanPercentage: number
  answers: Record<number, string>
  questions: Question[]
  onRestart: () => void
}

export function ResultScreen({ imanPercentage, answers, questions, onRestart }: ResultScreenProps) {
  const [activeTab, setActiveTab] = useState("summary")

  // Calculate correct answers
  const correctAnswers = Object.entries(answers).filter(([questionId, answer]) => {
    const question = questions.find((q) => q.id === Number.parseInt(questionId))
    return question?.correctAnswer === answer
  }).length

  // Get answered questions
  const answeredQuestions = questions.filter((q) => answers[q.id] !== undefined)

  // Get result message based on iman percentage
  const getResultMessage = () => {
    if (imanPercentage >= 80) {
      return "Excellent! Your understanding of the Islamic afterlife is very strong."
    } else if (imanPercentage >= 60) {
      return "Good job! You have a solid understanding of the Islamic afterlife."
    } else if (imanPercentage >= 40) {
      return "You have a basic understanding of the Islamic afterlife, but there's room for improvement."
    } else {
      return "You may want to study more about the Islamic afterlife to strengthen your understanding."
    }
  }

  return (
    <Card className="w-full bg-slate-800 border-slate-700 text-white">
      <CardHeader className="border-b border-slate-700">
        <CardTitle className="text-2xl text-amber-500">Your Journey Results</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 mb-6 bg-slate-700">
            <TabsTrigger value="summary" className="data-[state=active]:bg-amber-600">
              Summary
            </TabsTrigger>
            <TabsTrigger value="answers" className="data-[state=active]:bg-amber-600">
              Your Answers
            </TabsTrigger>
          </TabsList>
          <TabsContent value="summary" className="mt-0">
            <div className="space-y-6">
              <div className="p-4 bg-slate-700/50 rounded-lg">
                <h3 className="text-lg font-medium mb-2">Iman Level</h3>
                <ImanOMeter percentage={imanPercentage} size="md" />
              </div>

              <div className="p-4 bg-slate-700/50 rounded-lg">
                <h3 className="text-lg font-medium mb-2">Performance</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-sm text-slate-400">Correct Answers</p>
                    <p className="text-2xl font-bold text-green-500">{correctAnswers}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Total Questions</p>
                    <p className="text-2xl font-bold text-amber-500">{answeredQuestions.length}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-700/50 rounded-lg">
                <h3 className="text-lg font-medium mb-2">Feedback</h3>
                <p className="text-slate-300">{getResultMessage()}</p>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="answers" className="mt-0">
            <div className="space-y-4">
              {answeredQuestions.map((question) => {
                const userAnswer = answers[question.id]
                const isCorrect = userAnswer === question.correctAnswer
                const userOption = question.options.find((o) => o.value === userAnswer)
                const correctOption = question.options.find((o) => o.value === question.correctAnswer)

                return (
                  <div key={question.id} className="p-4 bg-slate-700/50 rounded-lg">
                    <p className="font-medium mb-2">{question.text}</p>
                    <div className="space-y-1 mb-2">
                      <p className="text-sm">
                        <span className="text-slate-400">Your answer: </span>
                        <span className={isCorrect ? "text-green-500" : "text-red-500"}>
                          {userOption?.label || userAnswer}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-sm">
                          <span className="text-slate-400">Correct answer: </span>
                          <span className="text-green-500">{correctOption?.label || question.correctAnswer}</span>
                        </p>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-2">{question.explanation}</p>
                  </div>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="border-t border-slate-700 pt-4">
        <Button onClick={onRestart} className="w-full bg-amber-600 hover:bg-amber-700">
          Start New Journey
        </Button>
      </CardFooter>
    </Card>
  )
}
