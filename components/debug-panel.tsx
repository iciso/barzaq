"use client"

import { useState, useEffect } from "react"

interface DebugPanelProps {
  gameState: string
  currentStageIndex: number
  currentSubStage: string
}

export function DebugPanel({ gameState, currentStageIndex, currentSubStage }: DebugPanelProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Press 'B' key to toggle debug panel
      if (e.key === "b" || e.key === "B") {
        setIsVisible((prev) => !prev)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed top-0 right-0 bg-black/80 text-white p-4 m-4 rounded-lg z-50 text-xs font-mono">
      <h3 className="font-bold mb-2">Developer Diagnostics (Press B to hide)</h3>
      <div className="space-y-1">
        <div>
          Game State: <span className="text-green-400">{gameState}</span>
        </div>
        <div>
          Stage Index: <span className="text-green-400">{currentStageIndex}</span>
        </div>
        <div>
          Sub Stage: <span className="text-green-400">{currentSubStage}</span>
        </div>
      </div>
    </div>
  )
}
