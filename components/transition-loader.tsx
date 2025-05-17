"use client"

import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

interface TransitionLoaderProps {
  text?: string
  nextStage?: string
  currentStageTitle?: string
  className?: string
}

export function TransitionLoader({
  text = "Loading next stage...",
  nextStage = "next stage",
  currentStageTitle = "current stage",
  className = "",
}: TransitionLoaderProps) {
  return (
    <div className={`flex flex-col items-center justify-center p-8 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h2 className="text-xl text-amber-500 font-semibold mb-2">Departing {currentStageTitle}</h2>
        <p className="text-slate-300">{text}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col items-center"
      >
        <div className="relative mb-6">
          <Loader2 className="w-16 h-16 text-amber-500 animate-spin" />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            <div className="w-8 h-8 rounded-full bg-amber-500/20" />
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
          className="text-amber-400/70 text-center max-w-md"
        >
          Your soul is transitioning to {nextStage}...
        </motion.p>
      </motion.div>
    </div>
  )
}
