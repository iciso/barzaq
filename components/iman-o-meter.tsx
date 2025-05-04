"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface ImanOMeterProps {
  percentage: number
  showLabel?: boolean
  size?: "sm" | "md" | "lg"
  className?: string
}

export function ImanOMeter({ percentage, showLabel = true, size = "md", className = "" }: ImanOMeterProps) {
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
  const getBackground = () => {
    if (percentage < 30) {
      return "url(/placeholder.svg?height=50&width=400&query=hellfire%20flames%20background)"
    } else if (percentage > 70) {
      return "url(/placeholder.svg?height=50&width=400&query=paradise%20garden%20background)"
    } else {
      return "linear-gradient(to right, rgb(127, 29, 29), rgb(161, 98, 7), rgb(21, 128, 61))"
    }
  }

  // Determine text color based on percentage
  const getTextColor = () => {
    if (percentage < 30) return "text-red-500"
    if (percentage > 70) return "text-green-500"
    return "text-amber-500"
  }

  return (
    <div className={`${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1 text-sm">
          <span className="text-red-400">Low Iman</span>
          <span className="font-medium text-amber-500">Iman-o-meter</span>
          <span className="text-green-400">High Iman</span>
        </div>
      )}
      <div
        className={`${sizeClasses} rounded-full overflow-hidden relative`}
        style={{
          backgroundImage: getBackground(),
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-amber-500 to-green-500 opacity-30"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white w-0.5 h-full opacity-70"></div>
        </div>
        <motion.div
          className="h-full bg-gradient-to-r from-red-500 via-amber-500 to-green-500 relative"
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
      {showLabel && <div className={`text-center mt-1 text-sm font-medium ${getTextColor()}`}>{percentage}% Iman</div>}
    </div>
  )
}
