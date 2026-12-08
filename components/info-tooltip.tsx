"use client"

import type React from "react"
import { useState } from "react"
import { Info, X } from "lucide-react"

interface InfoTooltipProps {
  children?: React.ReactNode
  title?: string
  content?: React.ReactNode
  reference?: string
  source?: string
  position?: "top" | "right" | "bottom" | "left"
  iconClass?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function InfoTooltip({
  children,
  title = "Additional information",
  content,
  reference,
  source,
  position = "top",
  iconClass = "bg-slate-700/80 text-slate-300",
  open,
  onOpenChange,
}: InfoTooltipProps) {
  const [localOpen, setLocalOpen] = useState(false)
  const isOpen = open ?? localOpen
  const setIsOpen = (next: boolean) => {
    setLocalOpen(next)
    onOpenChange?.(next)
  }

  const positionClass = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
  }[position]

  const arrowClass = {
    top: "top-full left-1/2 -translate-x-1/2 border-t-slate-800 border-l-transparent border-r-transparent border-b-transparent",
    right: "right-full top-1/2 -translate-y-1/2 border-r-slate-800 border-t-transparent border-b-transparent border-l-transparent",
    bottom: "bottom-full left-1/2 -translate-x-1/2 border-b-slate-800 border-l-transparent border-r-transparent border-t-transparent",
    left: "left-full top-1/2 -translate-y-1/2 border-l-slate-800 border-t-transparent border-b-transparent border-r-transparent",
  }[position]

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`rounded-full p-2 ${iconClass} hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-amber-500`}
        aria-label={`Info about ${title}`}
        aria-expanded={isOpen}
      >
        {children ?? <Info size={16} />}
      </button>

      {isOpen && (
        <>
          <button type="button" className="fixed inset-0 z-40 cursor-default" onClick={() => setIsOpen(false)} aria-label="Close information panel" />
          <div role="dialog" aria-label={title} className={`absolute z-50 ${positionClass} max-w-xs sm:max-w-sm bg-slate-800 text-white rounded-lg shadow-lg p-4 animate-in fade-in duration-200`}>
            <div className={`absolute w-0 h-0 border-8 ${arrowClass}`} />
            <div className="relative">
              <button type="button" onClick={() => setIsOpen(false)} className="absolute top-0 right-0 text-slate-400 hover:text-white" aria-label="Close tooltip">
                <X size={16} />
              </button>
              <h3 className="text-lg font-semibold text-amber-400 mb-2 pr-6">{title}</h3>
              {content && <div className="text-sm text-slate-200 mb-3">{content}</div>}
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
