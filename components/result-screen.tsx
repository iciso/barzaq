"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Question } from "@/lib/types"

interface ResultScreenProps {
  answers: Record<string, string>
  questions: Question[]
  onRestart: () => void
}

export function ResultScreen({ answers, questions, onRestart }: ResultScreenProps) {
  const [activeTab, setActiveTab] = useState("summary")
  const answeredQuestions = useMemo(() => questions.filter((question) => answers[question.id] !== undefined), [answers, questions])
  const correctAnswers = answeredQuestions.filter((question) => answers[question.id] === question.correctAnswer).length
  const percentage = answeredQuestions.length ? Math.round((correctAnswers / answeredQuestions.length) * 100) : 0

  return (
    <Card className="w-full bg-slate-800 border-slate-700 text-white">
      <CardHeader className="border-b border-slate-700">
        <CardTitle className="text-2xl text-amber-500">Your Learning Journey</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 mb-6 bg-slate-700">
            <TabsTrigger value="summary">Summary</TabsTrigger>
            <TabsTrigger value="answers">Review Answers</TabsTrigger>
          </TabsList>
          <TabsContent value="summary" className="mt-0">
            <div className="space-y-5">
              <div className="p-5 bg-slate-700/50 rounded-lg text-center">
                <p className="text-sm text-slate-400">Knowledge-check performance</p>
                <p className="text-4xl font-bold text-amber-400 mt-2">{percentage}%</p>
                <p className="text-slate-300 mt-2">{correctAnswers} correct out of {answeredQuestions.length} answered</p>
              </div>
              <p className="text-slate-300">
                This result describes performance on the questions in this game. It does not measure Iman, determine anyone's standing before Allah, or predict anyone's fate in the Hereafter.
              </p>
              <p className="text-slate-300">
                Revisit the chapters, read the cited sources, and continue learning with humility and reflection.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="answers" className="mt-0">
            <div className="space-y-4">
              {answeredQuestions.map((question) => {
                const userAnswer = answers[question.id]
                const isCorrect = userAnswer === question.correctAnswer
                const userOption = question.options.find((option) => option.value === userAnswer)
                const correctOption = question.options.find((option) => option.value === question.correctAnswer)
                return (
                  <div key={question.id} className="p-4 bg-slate-700/50 rounded-lg">
                    <p className="font-medium mb-2">{question.text}</p>
                    <p className="text-sm"><span className="text-slate-400">Your answer: </span><span className={isCorrect ? "text-green-400" : "text-amber-300"}>{userOption?.label || userAnswer}</span></p>
                    {!isCorrect && <p className="text-sm mt-1"><span className="text-slate-400">Suggested answer: </span><span className="text-green-400">{correctOption?.label || question.correctAnswer}</span></p>}
                    <p className="text-sm text-slate-300 mt-3">{question.explanation}</p>
                    {question.reference && <p className="text-sm text-slate-300 mt-2">{question.reference}</p>}
                    {question.source && <p className="text-xs text-slate-400 mt-1">Source: {question.source}</p>}
                    {question.sourceUrl && <a href={question.sourceUrl} target="_blank" rel="noreferrer" className="inline-block text-sm text-sky-300 underline mt-2">Open cited source</a>}
                  </div>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="border-t border-slate-700 pt-4">
        <Button onClick={onRestart} className="w-full bg-amber-600 hover:bg-amber-700">Start a New Journey</Button>
      </CardFooter>
    </Card>
  )
}
