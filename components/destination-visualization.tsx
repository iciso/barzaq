"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ParadiseScene } from "@/components/paradise-scene"
import { HellfireScene } from "@/components/hellfire-scene"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface DestinationVisualizationProps {
  /** Legacy score accepted during migration; deliberately ignored. */
  score?: number
  onClose?: () => void
}

export function DestinationVisualization({ onClose }: DestinationVisualizationProps) {
  const [activeTab, setActiveTab] = useState("paradise")
  const [showFinalMessage, setShowFinalMessage] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowFinalMessage(true), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 rounded-lg overflow-hidden">
      <div className="p-4">
        <h2 className="text-2xl font-bold text-center text-amber-500 mb-2">Explore the Final Destinations</h2>
        <p className="text-center text-slate-300 mb-5">
          Study the Quranic descriptions of Jannah and Jahannam as two separate topics. This is not a prediction of any player's fate.
        </p>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 bg-slate-700 mb-4">
            <TabsTrigger value="paradise">Jannah (Paradise)</TabsTrigger>
            <TabsTrigger value="hellfire">Jahannam (Hellfire)</TabsTrigger>
          </TabsList>
          <TabsContent value="paradise" className="mt-0">
            <ParadiseScene level="naim" intensity="medium" interactive={true} />
          </TabsContent>
          <TabsContent value="hellfire" className="mt-0">
            <HellfireScene level="jahannam" intensity="medium" interactive={true} />
          </TabsContent>
        </Tabs>
        {showFinalMessage && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-6 bg-slate-800 p-6 rounded-lg border border-amber-600/30">
            <h3 className="text-xl font-semibold text-amber-500 mb-3">A note on the unseen</h3>
            <p className="text-slate-300 mb-3">
              These visualisations are educational metaphors, not literal depictions. The true nature of the Hereafter is beyond human comprehension.
            </p>
            <p className="text-slate-300 mb-3">
              The Quran describes both warning and hope, and calls people to live with faith, justice, mercy and accountability. Ultimate judgment belongs to Allah.
            </p>
            <p className="text-sm text-amber-400 italic">
              "So whoever does an atom's weight of good will see it, and whoever does an atom's weight of evil will see it."
              <br />— Quran 99:7–8
            </p>
          </motion.div>
        )}
        <div className="mt-6 flex justify-center">
          <Button onClick={onClose} className="bg-amber-600 hover:bg-amber-700 text-white">Close Exploration</Button>
        </div>
      </div>
    </div>
  )
}
