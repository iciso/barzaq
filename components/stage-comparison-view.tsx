"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { afterlifeStages } from "@/lib/stages"
import type { AfterlifeStage } from "@/lib/types"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ImanOMeter } from "./iman-o-meter"

interface StageComparisonViewProps {
  stage: AfterlifeStage
  onContinue: () => void
  onBack: () => void
  imanPercentage: number
}

export function StageComparisonView({ stage, onContinue, onBack, imanPercentage }: StageComparisonViewProps) {
  const [activeTab, setActiveTab] = useState("believer")

  // Get current stage info
  const stageInfo = afterlifeStages.find((s) => s.id === stage)

  if (!stageInfo) return null

  return (
    <div className="w-full">
      <div className="mb-6 flex justify-center">
        <ImanOMeter percentage={imanPercentage} size="lg" className="max-w-md" />
      </div>

      <Card className="bg-slate-800 border-slate-700 text-white">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold text-center text-amber-500 mb-4">{stageInfo.title}</h2>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-2 mb-6 bg-slate-700">
              <TabsTrigger value="believer" className="data-[state=active]:bg-green-600">
                For the Believer
              </TabsTrigger>
              <TabsTrigger value="disbeliever" className="data-[state=active]:bg-red-600">
                For the Disbeliever
              </TabsTrigger>
            </TabsList>
            <TabsContent value="believer" className="mt-0">
              <div className="p-4 bg-green-900/20 border border-green-900/50 rounded-lg">
                <p className="mb-4">{stageInfo.believerExperience}</p>
                {stageInfo.believerQuote && (
                  <div className="italic text-green-300 border-l-4 border-green-500 pl-4 py-2">
                    "{stageInfo.believerQuote}"
                    {stageInfo.believerQuoteSource && (
                      <div className="text-sm text-green-400 mt-1">— {stageInfo.believerQuoteSource}</div>
                    )}
                  </div>
                )}
              </div>
            </TabsContent>
            <TabsContent value="disbeliever" className="mt-0">
              <div className="p-4 bg-red-900/20 border border-red-900/50 rounded-lg">
                <p className="mb-4">{stageInfo.disbelieverExperience}</p>
                {stageInfo.disbelieverQuote && (
                  <div className="italic text-red-300 border-l-4 border-red-500 pl-4 py-2">
                    "{stageInfo.disbelieverQuote}"
                    {stageInfo.disbelieverQuoteSource && (
                      <div className="text-sm text-red-400 mt-1">— {stageInfo.disbelieverQuoteSource}</div>
                    )}
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-between mt-6">
            <Button
              onClick={onBack}
              variant="outline"
              className="bg-slate-700 border-slate-600 hover:bg-slate-600 text-white"
            >
              <ChevronLeft className="mr-2 h-4 w-4" /> Back
            </Button>
            <Button onClick={onContinue} className="bg-amber-600 hover:bg-amber-700 text-white">
              Continue <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
