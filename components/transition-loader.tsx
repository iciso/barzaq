"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2 } from "lucide-react"

interface TransitionLoaderProps {
  onComplete: () => void
  duration?: number
}

export function TransitionLoader({ onComplete, duration = 3000 }: TransitionLoaderProps) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  const phrases = ["Preparing your journey...", "The soul's passage begins...", "Entering the realm of Barzaq..."]

  // Change phrase every second
  useEffect(() => {
    const phraseInterval = setInterval(() => {
      setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length)
    }, 1000)

    // Hide loader and trigger onComplete after duration
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onComplete, 500) // Allow exit animation to complete
    }, duration)

    return () => {
      clearInterval(phraseInterval)
      clearTimeout(timer)
    }
  }, [duration, onComplete, phrases.length])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 flex flex-col items-center justify-center bg-slate-900 z-50"
        >
          <div className="text-center space-y-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="w-24 h-24 rounded-full border-4 border-amber-500/30 flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
              </div>
              <motion.div
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-500"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "loop",
                }}
              />
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhraseIndex}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="h-8" // Fixed height to prevent layout shift
              >
                <p className="text-amber-400 text-xl font-arabic">{phrases[currentPhraseIndex]}</p>
              </motion.div>
            </AnimatePresence>

            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: duration / 1000, ease: "linear" }}
              className="w-64 h-1 bg-amber-500/50 rounded-full overflow-hidden"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
