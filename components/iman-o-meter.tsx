"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ImanOMeterProps {
  percentage: number
  size?: "sm" | "md" | "lg"
  showLabel?: boolean
  className?: string
}

export function ImanOMeter({ percentage, size = "md", showLabel = true, className = "" }: ImanOMeterProps) {
  const [prevPercentage, setPrevPercentage] = useState(percentage)

  useEffect(() => {
    setPrevPercentage(percentage)
  }, [percentage])

  // Determine size classes
  const sizeClasses = {
    sm: "h-4 max-w-xs",
    md: "h-6 max-w-md",
    lg: "h-8 max-w-lg",
  }[size]

  // Determine background based on percentage
  const getBackgroundStyle = () => {
    if (percentage < 30) {
      // Hellfire background for low iman
      return {
        background: "linear-gradient(to right, rgba(153, 27, 27, 0.8), rgba(220, 38, 38, 0.8))",
        boxShadow: "0 0 10px rgba(220, 38, 38, 0.5), 0 0 20px rgba(220, 38, 38, 0.3) inset",
      }
    } else if (percentage > 70) {
      // Paradise background for high iman
      return {
        background: "linear-gradient(to right, rgba(21, 128, 61, 0.8), rgba(34, 197, 94, 0.8))",
        boxShadow: "0 0 10px rgba(34, 197, 94, 0.5), 0 0 20px rgba(34, 197, 94, 0.3) inset",
      }
    } else {
      // Neutral background for middle iman
      return {
        background: "linear-gradient(to right, rgba(146, 64, 14, 0.8), rgba(217, 119, 6, 0.8))",
        boxShadow: "0 0 10px rgba(217, 119, 6, 0.5), 0 0 20px rgba(217, 119, 6, 0.3) inset",
      }
    }
  }

  // Determine text color based on percentage
  const getTextColor = () => {
    if (percentage < 30) return "text-red-500"
    if (percentage > 70) return "text-green-500"
    return "text-amber-500"
  }

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1 text-sm">
          <span className="text-red-400">Low Iman</span>
          <span className="font-medium text-amber-500">Iman-o-meter</span>
          <span className="text-green-400">High Iman</span>
        </div>
      )}
      <div
        className={cn(
          sizeClasses,
          "rounded-full overflow-hidden relative bg-slate-800/50 backdrop-blur-sm border border-slate-700",
        )}
      >
        <motion.div
          className="h-full relative"
          style={getBackgroundStyle()}
          initial={{ width: `${prevPercentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="absolute right-0 top-0 bottom-0 w-4 h-full bg-white rounded-full border-2 border-slate-800 shadow-md"
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.3, times: [0, 0.5, 1] }}
          ></motion.div>
        </motion.div>
      </div>
      {showLabel && (
        <div className={cn("text-center mt-1 text-sm font-medium", getTextColor())}>{percentage}% Iman</div>
      )}
    </div>
  )
}
