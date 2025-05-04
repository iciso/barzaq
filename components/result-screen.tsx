"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Question } from "@/lib/types"
import { Progress } from "@/components/ui/progress"
import { afterlifeStages } from "@/lib/stages"
import * as LucideIcons from "lucide-react"

interface ResultScreenProps {
  barakahPoints: number
  totalPossiblePoints: number
  answers: Record<number, string>
  questions: Question[]
  onRestart: () => void
}

export function ResultScreen({ barakahPoints, totalPossiblePoints, answers, questions, onRestart }: ResultScreenProps) {
  const percentage = Math.round((barakahPoints / totalPossiblePoints) * 100)

  // Determine the outcome message based on percentage
  let outcome = ""
  let outcomeDescription = ""
  let quoteText = ""
  let quoteSource = ""

  if (percentage >= 80) {
    outcome = "Gardens of Paradise"
    outcomeDescription =
      "Your journey through the afterlife has led you to Jannah. Your faith and good deeds have earned you eternal bliss in the Gardens of Paradise."
    quoteText =
      "Indeed, those who have believed and done righteous deeds - they will have the Gardens of Paradise as a lodging, wherein they abide eternally."
    quoteSource = "Quran 18:107-108"
  } else if (percentage >= 50) {
    outcome = "Mercy of Allah"
    outcomeDescription =
      "Your journey has been mixed, but Allah's mercy is vast. Your faith has outweighed your shortcomings, and you have hope in Allah's forgiveness."
    quoteText =
      "Indeed, Allah does not forgive association with Him, but He forgives what is less than that for whom He wills."
    quoteSource = "Quran 4:116"
  } else {
    outcome = "Need for Repentance"
    outcomeDescription =
      "Your journey has revealed many shortcomings in faith and deeds. This is a reminder to seek repentance and improve your relationship with Allah while there is still time in this life."
    quoteText =
      "Say, 'O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.'"
    quoteSource = "Quran 39:53"
  }

  // Calculate correct answers
  const correctAnswers = Object.entries(answers).filter(([id, answer]) => {
    const question = questions.find((q) => q.id === Number.parseInt(id))
    return question?.correctAnswer === answer
  }).length

  // Calculate stage performance
  const stagePerformance = afterlifeStages.map((stage) => {
    const stageQuestions = questions.filter((q) => q.stage === stage.id)
    const answeredQuestions = stageQuestions.filter((q) => answers[q.id] !== undefined)
    const correctStageAnswers = stageQuestions.filter((q) => answers[q.id] === q.correctAnswer)

    return {
      stage,
      total: stageQuestions.length,
      answered: answeredQuestions.length,
      correct: correctStageAnswers.length,
      percentage:
        answeredQuestions.length > 0 ? Math.round((correctStageAnswers.length / answeredQuestions.length) * 100) : 0,
    }
  })

  // Dynamic icon component renderer
  const renderIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons]
    return IconComponent ? <IconComponent className="h-4 w-4" /> : null
  }

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-amber-500">Your Afterlife Journey</CardTitle>
        <CardDescription className="text-slate-300">
          The results of your journey through the stages of the Islamic afterlife
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-2">{outcome}</h3>
          <p className="text-slate-300">{outcomeDescription}</p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>
              Barakah Points: {barakahPoints}/{totalPossiblePoints}
            </span>
            <span>{percentage}%</span>
          </div>
          <Progress value={percentage} className="h-3 bg-slate-700" />
        </div>

        <div className="bg-slate-700 p-4 rounded-md">
          <div className="flex justify-between text-sm mb-2">
            <span>Correct Answers:</span>
            <span>
              {correctAnswers}/{questions.length}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Questions Answered:</span>
            <span>
              {Object.keys(answers).length}/{questions.length}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Journey Performance</h3>
          {stagePerformance.map((perf) => (
            <div key={perf.stage.id} className="bg-slate-700/70 p-3 rounded-md">
              <div className="flex justify-between items-center text-sm mb-1">
                <div className="flex items-center gap-2">
                  <div className="bg-amber-500/20 p-1 rounded-full text-amber-500">{renderIcon(perf.stage.icon)}</div>
                  <span className="font-medium">{perf.stage.title}</span>
                </div>
                <span>
                  {perf.correct}/{perf.answered} correct ({perf.percentage}%)
                </span>
              </div>
              <Progress value={perf.percentage} className="h-2 bg-slate-600" />
            </div>
          ))}
        </div>

        <div className="bg-slate-700/50 p-4 rounded-md">
          <p className="text-sm text-slate-300 italic">
            "{quoteText}"
            <br />— {quoteSource}
          </p>
        </div>

        <div className="bg-slate-700 p-4 rounded-md">
          <h3 className="font-semibold mb-2">Remember</h3>
          <p className="text-sm text-slate-300">
            This game is an educational tool based on Islamic teachings about the afterlife. The real test is in this
            life, where our faith and deeds determine our eternal outcome.
          </p>
          <p className="text-sm text-slate-300 mt-2">
            "So whoever does an atom's weight of good will see it, and whoever does an atom's weight of evil will see
            it."
            <br />— Quran 99:7-8
          </p>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={onRestart} className="w-full bg-amber-600 hover:bg-amber-700 text-white">
          Start Again
        </Button>
      </CardFooter>
    </Card>
  )
}
