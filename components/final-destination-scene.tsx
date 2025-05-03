"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ParadiseScene } from "@/components/paradise-scene"
import { HellfireScene } from "@/components/hellfire-scene"
import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Info } from "lucide-react"

interface FinalDestinationSceneProps {
  barakahPoints: number
  totalPossiblePoints: number
  onContinue: () => void
  onBack: () => void
}

export function FinalDestinationScene({
  barakahPoints,
  totalPossiblePoints,
  onContinue,
  onBack,
}: FinalDestinationSceneProps) {
  const [activeTab, setActiveTab] = useState<string>("paradise")
  const [showInfo, setShowInfo] = useState(false)

  // Calculate percentage score
  const percentage = Math.round((barakahPoints / totalPossiblePoints) * 100)

  // Determine which paradise level to show based on score
  const paradiseLevel = percentage >= 80 ? "firdaus" : percentage >= 60 ? "adn" : "naim"

  // Determine which hellfire level to show based on score (inverse relationship)
  const hellfireLevel = percentage <= 30 ? "saqar" : percentage <= 50 ? "jahim" : "jahannam"

  // Determine visual intensity
  const intensity = percentage >= 70 ? "high" : percentage >= 40 ? "medium" : "low"

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-amber-500">The Final Destination</CardTitle>
        <CardDescription className="text-slate-300">
          The eternal abode in either Jannah (Paradise) or Jahannam (Hellfire)
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="text-sm text-slate-300">
            Barakah Points:{" "}
            <span className="text-amber-500 font-medium">
              {barakahPoints}/{totalPossiblePoints}
            </span>
          </div>
          <div className="text-sm text-slate-300">
            Score:{" "}
            <span
              className={`font-medium ${percentage >= 70 ? "text-emerald-500" : percentage >= 50 ? "text-amber-500" : "text-red-500"}`}
            >
              {percentage}%
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setShowInfo(!showInfo)}>
            <Info className="h-4 w-4 mr-1" /> Info
          </Button>
        </div>

        {showInfo && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-slate-700 p-4 rounded-md"
          >
            <p className="text-sm text-slate-200">
              In Islamic belief, the final destination of every soul is either Jannah (Paradise) or Jahannam (Hellfire),
              based on their faith and deeds in worldly life. Paradise has multiple levels, with Jannat al-Firdaus being
              the highest. Similarly, Hellfire has seven levels of varying severity.
            </p>
            <p className="text-sm text-slate-200 mt-2">
              This visualization is for educational purposes only. The actual appearance and experience of these realms
              are beyond human comprehension and can only be partially understood through the descriptions in the Quran
              and authentic Hadith.
            </p>
            <p className="text-sm text-slate-200 mt-2">
              <span className="text-amber-400 font-medium">Interactive Feature:</span> Click on the icons in each scene
              to learn more about specific aspects of Paradise and Hellfire from Islamic sources.
            </p>
          </motion.div>
        )}

        <Tabs defaultValue="paradise" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 bg-slate-700 mb-4">
            <TabsTrigger value="paradise" className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white">
              Jannah (Paradise)
            </TabsTrigger>
            <TabsTrigger value="hellfire" className="data-[state=active]:bg-red-800 data-[state=active]:text-white">
              Jahannam (Hellfire)
            </TabsTrigger>
          </TabsList>

          <TabsContent value="paradise" className="mt-0">
            <ParadiseScene level={paradiseLevel} intensity={intensity} interactive={true} />

            <div className="mt-4 bg-slate-700 p-4 rounded-md">
              <h3 className="font-semibold text-emerald-400 mb-2">
                {paradiseLevel === "firdaus"
                  ? "Jannat al-Firdaus (The Highest Paradise)"
                  : paradiseLevel === "adn"
                    ? "Jannat al-Adn (Gardens of Perpetual Residence)"
                    : "Jannat al-Naim (Gardens of Delight)"}
              </h3>
              <p className="text-sm text-slate-300">
                {paradiseLevel === "firdaus"
                  ? "The highest level of Paradise, directly beneath Allah's Throne. This is the abode of the prophets, the truthful, the martyrs, and the righteous."
                  : paradiseLevel === "adn"
                    ? "Beautiful gardens of eternal residence where the righteous will dwell forever in perfect happiness and contentment."
                    : "Gardens of pleasure and delight, with flowing rivers, abundant fruits, and eternal bliss."}
              </p>
              <p className="text-xs text-slate-400 italic mt-2">
                "Indeed, those who have believed and done righteous deeds - they will have the Gardens of Paradise as a
                lodging, wherein they abide eternally."
                <br />— Quran 18:107-108
              </p>
            </div>
          </TabsContent>

          <TabsContent value="hellfire" className="mt-0">
            <HellfireScene level={hellfireLevel} intensity={intensity} interactive={true} />

            <div className="mt-4 bg-slate-700 p-4 rounded-md">
              <h3 className="font-semibold text-red-400 mb-2">
                {hellfireLevel === "jahannam"
                  ? "Jahannam (The First Level)"
                  : hellfireLevel === "jahim"
                    ? "Al-Jahim (The Blazing Fire)"
                    : "Saqar (The Scorching Fire)"}
              </h3>
              <p className="text-sm text-slate-300">
                {hellfireLevel === "jahannam"
                  ? "The first level of Hellfire, where sinful believers may be punished temporarily before eventually being admitted to Paradise through Allah's mercy or intercession."
                  : hellfireLevel === "jahim"
                    ? "A deeper level with intense flames and severe punishment for those who rejected faith after it was made clear to them."
                    : "A severe level that 'leaves nothing and spares nothing,' described in the Quran as a place of extreme torment."}
              </p>
              <p className="text-xs text-slate-400 italic mt-2">
                "Indeed, Hell has been lying in wait. For the transgressors, a place of return."
                <br />— Quran 78:21-22
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onBack} className="text-slate-300">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button onClick={onContinue} className="bg-amber-600 hover:bg-amber-700 text-white">
          Continue <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
