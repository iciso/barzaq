"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { User, UserRound, Heart, Skull, Wind, Sparkles } from "lucide-react"

interface SakaratulMawtSceneProps {
  state: "believer" | "disbeliever"
  intensity?: "low" | "medium" | "high"
  interactive?: boolean
}

export function SakaratulMawtScene({
  state = "believer",
  intensity = "medium",
  interactive = true,
}: SakaratulMawtSceneProps) {
  const [hoverElement, setHoverElement] = useState<string | null>(null)

  // Determine colors based on state
  const colors = {
    believer: {
      primary: "text-blue-400",
      secondary: "text-blue-300",
      bg: "from-blue-900/20 to-blue-700/10",
      glow: "bg-blue-500",
      soul: "bg-blue-400",
    },
    disbeliever: {
      primary: "text-red-500",
      secondary: "text-red-400",
      bg: "from-red-900/20 to-red-700/10",
      glow: "bg-red-500",
      soul: "bg-red-500",
    },
  }

  // Determine animation speed based on intensity
  const speeds = {
    low: 1.5,
    medium: 1,
    high: 0.7,
  }

  const speed = speeds[intensity]

  return (
    <div className={`relative w-full min-h-[500px] rounded-lg bg-slate-800 overflow-hidden flex flex-col`}>
      {/* Background elements */}
      <div className="absolute inset-0 bg-slate-900/70 z-10"></div>

      {/* Body on deathbed */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-32 h-16 bg-slate-800 rounded-lg border border-slate-700 z-20"></div>

      {/* Person */}
      <div
        className={`absolute bottom-12 left-1/2 transform -translate-x-1/2 ${colors[state].primary} z-20`}
        onMouseEnter={() => interactive && setHoverElement("person")}
        onMouseLeave={() => interactive && setHoverElement(null)}
      >
        <UserRound className="h-8 w-8" />
      </div>

      {/* Soul leaving body */}
      <motion.div
        className={`absolute w-6 h-6 rounded-full ${colors[state].soul} blur-sm opacity-70 z-20`}
        initial={{ y: 0, x: 0, opacity: 0 }}
        animate={{
          y: state === "believer" ? [-30, -60, -90] : [-20, -40, -30, -50],
          x: state === "believer" ? [0, 10, 0] : [0, -10, 10, -5],
          opacity: [0.4, 0.7, 0.9],
        }}
        transition={{
          duration: 3 * speed,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
        }}
        style={{
          bottom: "12rem",
          left: "50%",
          marginLeft: "-0.75rem",
        }}
      />

      {/* Angels */}
      <motion.div
        className={`absolute ${colors[state].primary} z-20`}
        initial={{ y: 0, x: -50, opacity: 0 }}
        animate={{
          y: state === "believer" ? [-10, -30, -20] : [-5, -15, -10],
          x: state === "believer" ? [-60, -50, -60] : [-55, -45, -55],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 4 * speed,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
        }}
        style={{
          bottom: "12rem",
          left: "50%",
        }}
        onMouseEnter={() => interactive && setHoverElement("angel")}
        onMouseLeave={() => interactive && setHoverElement(null)}
      >
        <User className="h-8 w-8" />
      </motion.div>

      <motion.div
        className={`absolute ${colors[state].primary} z-20`}
        initial={{ y: 0, x: 50, opacity: 0 }}
        animate={{
          y: state === "believer" ? [-10, -30, -20] : [-5, -15, -10],
          x: state === "believer" ? [60, 50, 60] : [55, 45, 55],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 4 * speed,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
          delay: 0.5,
        }}
        style={{
          bottom: "12rem",
          left: "50%",
        }}
        onMouseEnter={() => interactive && setHoverElement("angel")}
        onMouseLeave={() => interactive && setHoverElement(null)}
      >
        <User className="h-8 w-8" />
      </motion.div>

      {/* Heartbeat for believer or skull for disbeliever */}
      {state === "believer" ? (
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-pink-500 z-20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 1 * speed,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
          }}
          onMouseEnter={() => interactive && setHoverElement("heart")}
          onMouseLeave={() => interactive && setHoverElement(null)}
        >
          <Heart className="h-6 w-6" />
        </motion.div>
      ) : (
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-500 z-20"
          animate={{
            rotate: [-5, 5, -5],
            opacity: [0.7, 0.5, 0.7],
          }}
          transition={{
            duration: 2 * speed,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
          }}
          onMouseEnter={() => interactive && setHoverElement("skull")}
          onMouseLeave={() => interactive && setHoverElement(null)}
        >
          <Skull className="h-6 w-6" />
        </motion.div>
      )}

      {/* Wind/breath effect */}
      <motion.div
        className={`absolute bottom-14 left-1/2 transform -translate-x-1/2 ${colors[state].secondary} z-20`}
        animate={{
          opacity: [0, 0.5, 0],
          y: [-5, -15, -25],
          x: [0, 5, 0],
        }}
        transition={{
          duration: 3 * speed,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
        }}
        onMouseEnter={() => interactive && setHoverElement("breath")}
        onMouseLeave={() => interactive && setHoverElement(null)}
      >
        <Wind className="h-5 w-5" />
      </motion.div>

      {/* Light/sparkles effect - more for believer, less for disbeliever */}
      {Array.from({ length: state === "believer" ? 5 : 2 }).map((_, i) => (
        <motion.div
          key={i}
          className={`absolute ${colors[state].secondary} z-20`}
          style={{
            top: `${20 + Math.random() * 40}%`,
            left: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            opacity: [0, 0.7, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: (2 + Math.random() * 2) * speed,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            delay: Math.random() * 2,
          }}
        >
          <Sparkles className="h-4 w-4" />
        </motion.div>
      ))}

      {/* Information tooltips */}
      <AnimatePresence>
        {hoverElement === "person" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white p-2 rounded text-xs max-w-xs text-center z-30"
          >
            {state === "believer"
              ? "The believer experiences a gentle departure of the soul, like a hair being pulled from dough"
              : "The disbeliever experiences a painful extraction of the soul, like a thorny branch pulled through wet wool"}
          </motion.div>
        )}

        {hoverElement === "angel" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white p-2 rounded text-xs max-w-xs text-center z-30"
          >
            {state === "believer"
              ? "Angels of mercy come with white shrouds and good news for the believer"
              : "Angels with severe faces come with rough cloths from Hell for the disbeliever"}
          </motion.div>
        )}

        {hoverElement === "heart" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white p-2 rounded text-xs max-w-xs text-center z-30"
          >
            The believer's heart finds peace in the remembrance of Allah during the final moments
          </motion.div>
        )}

        {hoverElement === "skull" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white p-2 rounded text-xs max-w-xs text-center z-30"
          >
            The disbeliever faces the reality of death with fear and regret
          </motion.div>
        )}

        {hoverElement === "breath" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white p-2 rounded text-xs max-w-xs text-center z-30"
          >
            {state === "believer"
              ? "The final breaths of the believer are accompanied by the testimony of faith"
              : "The disbeliever's final breaths are filled with distress and regret"}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fallback content */}
      <div className="absolute inset-0 flex items-center justify-center bg-slate-800 text-white z-0">
        <div className="text-center p-6">
          <h3 className="text-xl font-semibold mb-4">Moment of Death Visualization</h3>
          <p>Exploring the transition of the soul from this world to the next...</p>
        </div>
      </div>
    </div>
  )
}
