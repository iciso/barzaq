"use client"

import { useState, type ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

interface InfoTooltipProps {
  title: string
  content: ReactNode
  reference?: string
  source?: string
  position?: "top" | "bottom" | "left" | "right"
  children: ReactNode
  iconClass?: string
}

export function InfoTooltip({
  title,
  content,
  reference,
  source,
  position = "top",
  children,
  iconClass = "bg-amber-500/20 text-amber-500",
}: InfoTooltipProps) {
  const [isOpen, setIsOpen] = useState(false)

  // Determine tooltip position
  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  }[position]

  // Determine arrow position
  const arrowClasses = {
    top: "top-full left-1/2 -translate-x-1/2 border-t-slate-800 border-l-transparent border-r-transparent border-b-transparent",
    bottom:
      "bottom-full left-1/2 -translate-x-1/2 border-b-slate-800 border-l-transparent border-r-transparent border-t-transparent",
    left: "left-full top-1/2 -translate-y-1/2 border-l-slate-800 border-t-transparent border-b-transparent border-r-transparent",
    right:
      "right-full top-1/2 -translate-y-1/2 border-r-slate-800 border-t-transparent border-b-transparent border-l-transparent",
  }[position]

  return (
    <div className="relative inline-block">
      {/* Clickable element */}
      <div
        className={`cursor-pointer rounded-full p-2 ${iconClass} transition-colors duration-200 hover:opacity-80`}
        onClick={() => setIsOpen(true)}
      >
        {children}
      </div>

      {/* Tooltip */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className={`absolute z-50 ${positionClasses} w-64 bg-slate-800 rounded-lg shadow-lg p-4 border border-slate-700`}
          >
            {/* Close button */}
            <button
              className="absolute top-2 right-2 text-slate-400 hover:text-white"
              onClick={(e) => {
                e.stopPropagation()
                setIsOpen(false)
              }}
            >
              <X size={16} />
            </button>

            {/* Content */}
            <div className="space-y-2">
              <h3 className="font-semibold text-amber-500">{title}</h3>
              <div className="text-sm text-slate-300">{content}</div>
              {(reference || source) && (
                <div className="text-xs italic text-slate-400 mt-2">
                  {reference && <p>{reference}</p>}
                  {source && <p>— {source}</p>}
                </div>
              )}
            </div>

            {/* Arrow */}
            <div className={`absolute w-0 h-0 border-solid border-8 ${arrowClasses}`} style={{ zIndex: 51 }}></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
