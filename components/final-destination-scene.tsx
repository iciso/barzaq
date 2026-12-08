"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ParadiseScene } from "@/components/paradise-scene"
import { HellfireScene } from "@/components/hellfire-scene"
import { ArrowRight, ArrowLeft, Info } from "lucide-react"

interface FinalDestinationSceneProps {
  /** Legacy props are accepted during migration but never influence either learning view. */
  barakahPoints?: number
  totalPossiblePoints?: number
  onContinue: () => void
  onBack: () => void
}

export function FinalDestinationScene({ onContinue, onBack }: FinalDestinationSceneProps) {
  const [activeTab, setActiveTab] = useState("paradise")
  const [showInfo, setShowInfo] = useState(false)

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-amber-500">Explore the Final Destinations</CardTitle>
        <CardDescription className="text-slate-300">
          An evidence-led study of Quranic and Prophetic descriptions of Jannah and Jahannam.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-end">
          <Button variant="ghost" size="sm" onClick={() => setShowInfo(!showInfo)}>
            <Info className="h-4 w-4 mr-1" /> Why two explorations?
          </Button>
        </div>
        {showInfo && (
          <div className="bg-slate-700 p-4 rounded-md">
            <p className="text-sm text-slate-200">
              These are independent educational topics, not destinations assigned to the player. A quiz score cannot measure faith, determine anyone's standing before Allah, or predict their fate. The reality of the Hereafter exceeds every worldly visual representation.
            </p>
          </div>
        )}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 bg-slate-700 mb-4">
            <TabsTrigger value="paradise">Jannah (Paradise)</TabsTrigger>
            <TabsTrigger value="hellfire">Jahannam (Hellfire)</TabsTrigger>
          </TabsList>
          <TabsContent value="paradise" className="mt-0 space-y-4">
            <ParadiseScene level="naim" intensity="medium" interactive={true} />
            <p className="text-sm text-slate-300">
              Explore the Quranic descriptions of gardens, rivers, peace and blessings. The descriptions are a guide to learning, not a literal depiction of the unseen.
            </p>
          </TabsContent>
          <TabsContent value="hellfire" className="mt-0 space-y-4">
            <HellfireScene level="jahannam" intensity="medium" interactive={true} />
            <p className="text-sm text-slate-300">
              Explore the Quranic warnings and descriptions of punishment with care and context. This material is not a classification of any individual.
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onBack} className="text-slate-300"><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
        <Button onClick={onContinue} className="bg-amber-600 hover:bg-amber-700 text-white">Continue <ArrowRight className="ml-2 h-4 w-4" /></Button>
      </CardFooter>
    </Card>
  )
}
