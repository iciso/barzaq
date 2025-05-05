"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"

interface InfoTooltipProps {
  children: React.ReactNode
  title: string
  content: React.ReactNode
  reference?: string
  source?: string
  position?: "top" | "right" | "bottom" | "left"
  iconClass?: string
}

export function InfoTooltip({
  children,
  title,
  content,
  reference,
  source,
  position = "top",
  iconClass = "bg-slate-700/80 text-slate-300",
}: InfoTooltipProps) {
  const [isOpen, setIsOpen] = useState(false)

  // Calculate positioning classes based on the position prop
  const getPositionClasses = () => {
    switch (position) {
      case "top":
        return "bottom-full left-1/2 -translate-x-1/2 mb-2"
      case "right":
        return "left-full top-1/2 -translate-y-1/2 ml-2"
      case "bottom":
        return "top-full left-1/2 -translate-x-1/2 mt-2"
      case "left":
        return "right-full top-1/2 -translate-y-1/2 mr-2"
      default:
        return "bottom-full left-1/2 -translate-x-1/2 mb-2"
    }
  }

  // Calculate arrow positioning classes
  const getArrowClasses = () => {
    switch (position) {
      case "top":
        return "top-full left-1/2 -translate-x-1/2 border-t-slate-800 border-l-transparent border-r-transparent border-b-transparent"
      case "right":
        return "right-full top-1/2 -translate-y-1/2 border-r-slate-800 border-t-transparent border-b-transparent border-l-transparent"
      case "bottom":
        return "bottom-full left-1/2 -translate-x-1/2 border-b-slate-800 border-l-transparent border-r-transparent border-t-transparent"
      case "left":
        return "left-full top-1/2 -translate-y-1/2 border-l-slate-800 border-t-transparent border-b-transparent border-r-transparent"
      default:
        return "top-full left-1/2 -translate-x-1/2 border-t-slate-800 border-l-transparent border-r-transparent border-b-transparent"
    }
  }

  // Determine max width based on position
  const getMaxWidthClass = () => {
    switch (position) {
      case "top":
      case "bottom":
        return "max-w-xs sm:max-w-sm"
      case "left":
      case "right":
        return "max-w-xs"
      default:
        return "max-w-xs sm:max-w-sm"
    }
  }

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`rounded-full p-2 ${iconClass} hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-amber-500`}
        aria-label={`Info about ${title}`}
      >
        {children}
      </button>

      {isOpen && (
        <>
          {/* Backdrop for closing the tooltip when clicking outside */}
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} aria-hidden="true"></div>

          {/* Tooltip content */}
          <div
            className={`absolute z-50 ${getPositionClasses()} ${getMaxWidthClass()} bg-slate-800 text-white rounded-lg shadow-lg p-4 animate-in fade-in duration-200`}
          >
            {/* Arrow */}
            <div className={`absolute w-0 h-0 border-8 ${getArrowClasses()}`}></div>

            <div className="relative">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-0 right-0 text-slate-400 hover:text-white"
                aria-label="Close tooltip"
              >
                <X size={16} />
              </button>

              <h3 className="text-lg font-semibold text-amber-400 mb-2">{title}</h3>
              <div className="text-sm text-slate-200 mb-3">{content}</div>

              {reference && (
                <div className="text-xs italic text-amber-300/80 mt-2 border-t border-slate-700 pt-2">
                  {reference}
                  {source && <div className="text-slate-400 mt-1">— {source}</div>}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
