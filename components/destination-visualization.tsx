"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ParadiseScene } from "@/components/paradise-scene"
import { HellfireScene } from "@/components/hellfire-scene"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface DestinationVisualizationProps {
  score: number // Percentage score from 0-100
  onClose?: () => void
}

export function DestinationVisualization({ score, onClose }: DestinationVisualizationProps) {
  const [activeTab, setActiveTab] = useState<string>(score >= 50 ? "paradise" : "hellfire")
  const [showFinalMessage, setShowFinalMessage] = useState(false)

  // Determine which paradise/hellfire level to show based on score
  const paradiseLevel = score >= 80 ? "firdaus" : score >= 60 ? "adn" : "naim"
  const hellfireLevel = score <= 30 ? "saqar" : score <= 50 ? "jahim" : "jahannam"

  // Determine visual intensity
  const intensity = score >= 70 ? "high" : score >= 40 ? "medium" : "low"

  useEffect(() => {
    // Show final message after a delay
    const timer = setTimeout(() => {
      setShowFinalMessage(true)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 rounded-lg overflow-hidden">
      <div className="p-4">
        <h2 className="text-2xl font-bold text-center text-amber-500 mb-4">Your Eternal Destination</h2>

        <div className="flex justify-between items-center mb-4">
          <div className="text-slate-300">
            Your Score:{" "}
            <span
              className={`font-bold ${score >= 70 ? "text-emerald-500" : score >= 50 ? "text-amber-500" : "text-red-500"}`}
            >
              {score}%
            </span>
          </div>
          <div className="text-slate-300">
            Destination:{" "}
            <span className={`font-bold ${score >= 50 ? "text-emerald-500" : "text-red-500"}`}>
              {score >= 80
                ? "Jannat al-Firdaus"
                : score >= 60
                  ? "Jannat al-Adn"
                  : score >= 50
                    ? "Jannat al-Naim"
                    : score >= 30
                      ? "Jahannam"
                      : score >= 20
                        ? "Al-Jahim"
                        : "Saqar"}
            </span>
          </div>
        </div>

        <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab} className="w-full">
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
          </TabsContent>

          <TabsContent value="hellfire" className="mt-0">
            <HellfireScene level={hellfireLevel} intensity={intensity} interactive={true} />
          </TabsContent>
        </Tabs>

        {showFinalMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-6 bg-slate-800 p-6 rounded-lg border border-amber-600/30"
          >
            <h3 className="text-xl font-semibold text-amber-500 mb-3">Remember</h3>
            <p className="text-slate-300 mb-3">
              This visualization is a simplified representation based on descriptions from Islamic sources. The true
              nature of Paradise and Hellfire is beyond human comprehension and far more magnificent or severe than any
              worldly depiction.
            </p>
            <p className="text-slate-300 mb-3">
              The real test is in this life, where our faith and deeds determine our eternal outcome. Use this knowledge
              as motivation to strive for righteousness and avoid sin.
            </p>
            <p className="text-sm text-amber-400 italic">
              "So whoever does an atom's weight of good will see it, and whoever does an atom's weight of evil will see
              it."
              <br />— Quran 99:7-8
            </p>
          </motion.div>
        )}

        <div className="mt-6 flex justify-center">
          <Button onClick={onClose} className="bg-amber-600 hover:bg-amber-700 text-white">
            Close Visualization
          </Button>
        </div>
      </div>
    </div>
  )
}
