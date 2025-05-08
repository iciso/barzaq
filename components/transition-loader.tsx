"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface TransitionLoaderProps {
  onComplete?: () => void
  className?: string
  text?: string
}

export function TransitionLoader({ onComplete, className = "", text = "Loading..." }: TransitionLoaderProps) {
  const [showFallbackButton, setShowFallbackButton] = useState(false)

  // Safety timeout - if loader is shown for too long, display a continue button
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFallbackButton(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`flex flex-col items-center justify-center min-h-[400px] p-8 bg-slate-800 rounded-lg ${className}`}>
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xl font-medium text-amber-400"
        >
          {text}
        </motion.div>
      </div>

      <div className="relative w-16 h-16">
        {/* Outer circle */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-amber-500/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />

        {/* Spinning arc */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-amber-500"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />

        {/* Inner pulsing circle */}
        <motion.div
          className="absolute inset-4 rounded-full bg-amber-500/30"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        />
      </div>

      <motion.div
        className="mt-8 text-sm text-slate-400 max-w-xs text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Prepare yourself for the next stage of your journey through the afterlife...
      </motion.div>

      {showFallbackButton && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-md"
          onClick={() => {
            console.log("Fallback button clicked")
            if (onComplete) {
              onComplete()
            } else {
              window.location.reload()
            }
          }}
        >
          Continue Journey
        </motion.button>
      )}
    </div>
  )
}
