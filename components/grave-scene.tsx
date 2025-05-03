"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"

interface GraveSceneProps {
  graveState: "neutral" | "expanded" | "constricted"
  lightLevel: "dark" | "dim" | "light"
}

export function GraveScene({ graveState, lightLevel }: GraveSceneProps) {
  const [showAngels, setShowAngels] = useState(false)

  useEffect(() => {
    // Show angels after 1.5 seconds
    const timer = setTimeout(() => {
      setShowAngels(true)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  // Determine background color based on light level
  const bgColor = {
    dark: "bg-slate-900",
    dim: "bg-slate-800",
    light: "bg-slate-700",
  }[lightLevel]

  // Determine grave width based on grave state
  const graveWidth = {
    constricted: "w-[90%]",
    neutral: "w-[95%]",
    expanded: "w-full",
  }[graveState]

  return (
    <Card className={`w-full h-[500px] overflow-hidden ${bgColor} transition-colors duration-1000`}>
      <CardContent className="p-0 h-full relative flex flex-col items-center justify-center">
        {/* Grave visualization */}
        <div
          className={`${graveWidth} h-[80%] mx-auto relative transition-all duration-1000 border border-slate-600 rounded-md flex items-center justify-center`}
        >
          <div className="text-center text-slate-400">
            <p className="mb-4 text-lg">The relatives have departed...</p>
            <p className="text-sm opacity-70">You hear the sound of their footsteps fading away.</p>
          </div>

          {/* Angels appearing */}
          {showAngels && (
            <motion.div
              className="absolute inset-0 bg-slate-800/80 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <div className="text-center text-white">
                <h2 className="text-2xl font-semibold mb-4">The Angels Appear</h2>
                <p className="mb-2">Munkar and Nakir have arrived to question you.</p>
                <p className="text-sm text-slate-300 italic">
                  "As mentioned in Sunan al-Tirmidhi 1071, the angels will now question you about your faith and deeds."
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Earth/soil visualization at bottom */}
        <div className="absolute bottom-0 w-full h-[20%] bg-amber-900/80"></div>
      </CardContent>
    </Card>
  )
}
