"use client"

import { motion, AnimatePresence } from "framer-motion"
import type { ReactNode } from "react"

interface FadeTransitionProps {
  show: boolean
  children: ReactNode
  duration?: number
  className?: string
}

export function FadeTransition({ show, children, duration = 0.5, className = "" }: FadeTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
