"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SakaratulMawtScene } from "@/components/sakaratul-mawt-scene"
import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Info } from "lucide-react"

interface DeathExperienceSceneProps {
  barakahPoints: number
  totalPossiblePoints: number
  onContinue: () => void
  onBack?: () => void
}

export function DeathExperienceScene({
  barakahPoints,
  totalPossiblePoints,
  onContinue,
  onBack,
}: DeathExperienceSceneProps) {
  const [activeTab, setActiveTab] = useState<string>("believer")
  const [showInfo, setShowInfo] = useState(false)

  // Calculate percentage score
  const percentage = Math.round((barakahPoints / totalPossiblePoints) * 100)

  // Determine visual intensity
  const intensity = percentage >= 70 ? "high" : percentage >= 40 ? "medium" : "low"

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-amber-500">Sakaratul Mawt (Moment of Death)</CardTitle>
        <CardDescription className="text-slate-300">
          The moment when the soul leaves the body, marking the transition to the afterlife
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
              In Islamic belief, the experience of death differs for believers and disbelievers. For the believer, death
              is eased and angels of mercy come with good news. For the disbeliever, death is difficult and angels with
              severe faces come.
            </p>
            <p className="text-sm text-slate-200 mt-2">
              The soul is gently drawn out for the believer like a drop of water from a water skin, while for the
              disbeliever, it is harshly pulled like a thorny branch being pulled through wet wool.
            </p>
            <p className="text-sm text-slate-200 mt-2">
              <span className="text-amber-400 font-medium">Interactive Feature:</span> Click on the icons in the scene
              to learn more about specific aspects of death from Islamic sources.
            </p>
          </motion.div>
        )}

        <Tabs defaultValue="believer" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 bg-slate-700 mb-4">
            <TabsTrigger value="believer" className="data-[state=active]:bg-blue-700 data-[state=active]:text-white">
              Believer's Experience
            </TabsTrigger>
            <TabsTrigger value="disbeliever" className="data-[state=active]:bg-red-800 data-[state=active]:text-white">
              Disbeliever's Experience
            </TabsTrigger>
          </TabsList>

          <TabsContent value="believer" className="mt-0">
            <SakaratulMawtScene state="believer" intensity={intensity} interactive={true} />

            <div className="mt-4 bg-slate-700 p-4 rounded-md">
              <h3 className="font-semibold text-blue-400 mb-2">The Believer at Death</h3>
              <p className="text-sm text-slate-300">
                For the believer, death is eased. Angels of mercy come with white shrouds and good news of Allah's
                pleasure and Paradise. The soul comes out easily like a drop of water flowing from a water skin.
              </p>
              <p className="text-xs text-slate-400 italic mt-2">
                "Those whose lives the angels take while they are in a pious state, saying to them: Peace be upon you,
                enter Paradise for what you used to do."
                <br />— Quran 16:32
              </p>
            </div>
          </TabsContent>

          <TabsContent value="disbeliever" className="mt-0">
            <SakaratulMawtScene state="disbeliever" intensity={intensity} interactive={true} />

            <div className="mt-4 bg-slate-700 p-4 rounded-md">
              <h3 className="font-semibold text-red-400 mb-2">The Disbeliever at Death</h3>
              <p className="text-sm text-slate-300">
                For the disbeliever, death is difficult. Angels with severe faces come, and the soul is extracted
                harshly, like a thorny branch being pulled through wet wool. They receive news of Allah's anger and
                punishment.
              </p>
              <p className="text-xs text-slate-400 italic mt-2">
                "And if you could see when the angels take the souls of those who disbelieved, striking their faces and
                their backs and [saying], 'Taste the punishment of the Burning Fire.'"
                <br />— Quran 8:50
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>

      <CardFooter className="flex justify-between">
        {onBack && (
          <Button variant="outline" onClick={onBack} className="text-slate-300">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
        )}
        <Button onClick={onContinue} className="bg-amber-600 hover:bg-amber-700 text-white ml-auto">
          Continue <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
