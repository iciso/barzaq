"use client"

import type { ComponentType } from "react"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { afterlifeStages } from "@/lib/stages"
import * as LucideIcons from "lucide-react"

interface IntroScreenProps {
  onStart: () => void
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  // Dynamic icon component renderer
  const renderIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as ComponentType<{ className?: string }> | undefined
    return IconComponent ? <IconComponent className="h-4 w-4" /> : null
  }

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold text-amber-500">Barzaq</CardTitle>
        <CardDescription className="text-slate-300 text-lg">The Islamic Afterlife Journey</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-center text-lg">
          This learning journey explores Quranic passages, Prophetic narrations and scholarly explanations concerning the Hereafter. Individual reports and interpretations are identified for careful review.
        </p>
        <div className="bg-slate-700 p-4 rounded-md">
          <h3 className="font-semibold mb-2">About Barzaq (البرزخ)</h3>
          <p className="text-sm text-slate-300">
            In Islamic belief, Barzakh is the intermediate state between death and the Day of Resurrection (Yawm
            al-Qiyamah). Islamic sources describe experiences in Barzakh, while many details of this unseen realm remain beyond our direct knowledge.
          </p>
          <p className="text-sm text-slate-300 mt-2">
            "And behind them is a barrier (barzakh) until the Day they are resurrected." — Quran 23:100
          </p>
        </div>
        <div className="bg-slate-700 p-4 rounded-md">
          <h3 className="font-semibold mb-2">The Afterlife Journey</h3>
          <p className="text-sm text-slate-300 mb-3">
            This journey will take you through the stages of the Islamic afterlife, from the moment of death to the final
            destination:
          </p>
          <ul className="text-sm text-slate-300 space-y-2 mt-2">
            {afterlifeStages.map((stage) => (
              <li key={stage.id} className="flex items-center gap-2">
                <div className="bg-amber-500/20 p-1 rounded-full text-amber-500">{renderIcon(stage.icon)}</div>
                <span>{stage.title}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-700 p-4 rounded-md">
          <h3 className="font-semibold mb-2">Game Mechanics</h3>
          <ul className="text-sm text-slate-300 list-disc pl-5 space-y-1">
            <li>Answer questions based on Islamic teachings about faith and deeds</li>
            <li>Complete chapter knowledge checks; results reflect learning in this activity only</li>
            <li>Explore explanations and evidence after each answer</li>
            <li>Question sources are shown where available; material awaiting verification is identified</li>
          </ul>
        </div>
        <div className="bg-slate-700/50 p-4 rounded-md">
          <p className="text-sm text-slate-400 italic">
            "Every soul will taste death. And We test you with evil and with good as trial; and to Us you will be
            returned."
            <br />— Quran 21:35
          </p>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={onStart} className="w-full bg-amber-600 hover:bg-amber-700 text-white">
          Begin the Journey
        </Button>
      </CardFooter>
    </Card>
  )
}
