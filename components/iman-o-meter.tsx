"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface ImanOMeterProps {
  score: number
  maxScore: number
  className?: string
  showLabel?: boolean
  showPercentage?: boolean
  size?: "sm" | "md" | "lg"
  animated?: boolean
}

export function ImanOMeter({
  score,
  maxScore,
  className,
  showLabel = true,
  showPercentage = true,
  size = "md",
  animated = true,
}: ImanOMeterProps) {
  const [displayScore, setDisplayScore] = useState(0)
  const percentage = Math.min(100, Math.max(0, Math.round((score / maxScore) * 100)))

  // Determine color based on percentage
  const getColor = (percent: number) => {
    if (percent >= 80) return "bg-emerald-500"
    if (percent >= 60) return "bg-green-500"
    if (percent >= 40) return "bg-yellow-500"
    if (percent >= 20) return "bg-orange-500"
    return "bg-red-500"
  }

  // Determine text color based on percentage
  const getTextColor = (percent: number) => {
    if (percent >= 60) return "text-emerald-500"
    if (percent >= 40) return "text-yellow-500"
    if (percent >= 20) return "text-orange-500"
    return "text-red-500"
  }

  // Animation effect
  useEffect(() => {
    if (!animated) {
      setDisplayScore(percentage)
      return
    }

    const duration = 1000 // 1 second animation
    const startTime = Date.now()
    const startValue = displayScore
    const endValue = percentage

    const animateScore = () => {
      const now = Date.now()
      const elapsed = now - startTime

      if (elapsed >= duration) {
        setDisplayScore(endValue)
        return
      }

      const progress = elapsed / duration
      const currentValue = startValue + (endValue - startValue) * progress
      setDisplayScore(Math.round(currentValue))
      requestAnimationFrame(animateScore)
    }

    requestAnimationFrame(animateScore)
  }, [percentage, animated, displayScore])

  // Size classes
  const sizeClasses = {
    sm: "h-2",
    md: "h-4",
    lg: "h-6",
  }

  return (
    <div className={cn("w-full space-y-1", className)}>
      {showLabel && (
        <div className="flex justify-between items-center text-sm">
          <span className="font-medium">Iman-o-meter</span>
          {showPercentage && <span className={cn("font-semibold", getTextColor(displayScore))}>{displayScore}%</span>}
        </div>
      )}
      <div className={cn("w-full bg-slate-700 rounded-full overflow-hidden", sizeClasses[size])}>
        <div
          className={cn("h-full rounded-full transition-all duration-300", getColor(displayScore))}
          style={{ width: `${displayScore}%` }}
        />
      </div>
    </div>
  )
}
