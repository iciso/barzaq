"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { ImanOMeter } from "./iman-o-meter"

interface DeathExperienceSceneProps {
  imanPercentage: number
  onContinue: () => void
}

export function DeathExperienceScene({ imanPercentage, onContinue }: DeathExperienceSceneProps) {
  const [step, setStep] = useState(0)
  const [showContinue, setShowContinue] = useState(false)

  // Determine the experience based on iman percentage
  const getExperienceType = () => {
    if (imanPercentage >= 70) return "peaceful"
    if (imanPercentage <= 30) return "difficult"
    return "neutral"
  }

  const experienceType = getExperienceType()

  // Content for each experience type
  const experiences = {
    peaceful: [
      "Your soul is gently drawn from your body, like a drop of water from a cup.",
      "The angels greet you with smiles and glad tidings, saying 'Peace be upon you, O pure soul. Come out to forgiveness from Allah and His pleasure.'",
      "Your soul is wrapped in silk and fragrance, and carried upward through the heavens.",
      "The gates of heaven open for you, and you are welcomed by the angels.",
    ],
    neutral: [
      "Your soul separates from your body, neither with ease nor with great difficulty.",
      "The angels approach with neutral expressions, neither harsh nor welcoming.",
      "Your soul is taken and carried upward, passing through the heavens with some pauses along the way.",
      "You await judgment, uncertain of what is to come.",
    ],
    difficult: [
      "Your soul clings to your body, and is painfully extracted like a thorny branch pulled through wet wool.",
      "The angels approach with stern faces, saying 'Come out, O impure soul, to the wrath of Allah.'",
      "Your soul is wrapped in coarse cloth with a foul odor, and carried upward.",
      "The gates of heaven are closed to you, and you are returned to earth.",
    ],
  }

  // Colors for each experience type
  const colors = {
    peaceful: "text-green-400",
    neutral: "text-amber-400",
    difficult: "text-red-400",
  }

  // Background gradients for each experience type
  const backgrounds = {
    peaceful: "bg-gradient-to-b from-slate-900 via-green-950/30 to-slate-900",
    neutral: "bg-gradient-to-b from-slate-900 via-amber-950/30 to-slate-900",
    difficult: "bg-gradient-to-b from-slate-900 via-red-950/30 to-slate-900",
  }

  // Auto-advance through steps
  useEffect(() => {
    if (step < experiences[experienceType].length) {
      const timer = setTimeout(() => {
        setStep(step + 1)
      }, 3000)
      return () => clearTimeout(timer)
    } else {
      setShowContinue(true)
    }
  }, [step, experienceType, experiences])

  return (
    <div
      className={`relative w-full min-h-[500px] rounded-lg p-6 ${backgrounds[experienceType]} flex flex-col items-center justify-center`}
    >
      <h2 className="text-2xl font-bold text-white mb-8">The Experience of Death</h2>

      <div className="w-full max-w-md mb-8">
        <ImanOMeter percentage={imanPercentage} size="md" />
      </div>

      <div className="relative w-full h-64 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {step > 0 && step <= experiences[experienceType].length && (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className={`text-center p-6 rounded-lg bg-slate-800/80 backdrop-blur-sm ${colors[experienceType]} max-w-md`}
            >
              <p className="text-lg">{experiences[experienceType][step - 1]}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showContinue && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
            <Button onClick={onContinue} className="mt-8 bg-amber-600 hover:bg-amber-700">
              Continue to Next Stage
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
