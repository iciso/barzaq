"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface ImanOMeterProps {
  imanLevel: number // 0-100 percentage
  totalPossiblePoints: number
  currentPoints: number
}

export function ImanOMeter({ imanLevel, totalPossiblePoints, currentPoints }: ImanOMeterProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Determine background based on iman level
  const getBackgroundImage = () => {
    if (imanLevel >= 75) {
      return "url('/paradise-bg.jpg')"
    } else if (imanLevel >= 50) {
      return "url('/neutral-bg.jpg')"
    } else {
      return "url('/hellfire-bg.jpg')"
    }
  }

  // Determine text color based on iman level
  const getTextColor = () => {
    if (imanLevel >= 75) {
      return "text-emerald-500"
    } else if (imanLevel >= 50) {
      return "text-amber-500"
    } else {
      return "text-red-500"
    }
  }

  return (
    <div
      className="absolute top-4 left-1/2 transform -translate-x-1/2 z-30 cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <Card
        className={`transition-all duration-300 overflow-hidden border-2 ${
          imanLevel >= 75 ? "border-emerald-500" : imanLevel >= 50 ? "border-amber-500" : "border-red-500"
        }`}
        style={{
          width: isExpanded ? "280px" : "140px",
          backgroundImage: getBackgroundImage(),
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-black/70 p-2 backdrop-blur-sm">
          <div className="flex flex-col items-center">
            <h3 className="text-white text-sm font-semibold">Iman-o-meter</h3>
            <div className={`text-lg font-bold ${getTextColor()}`}>{imanLevel}%</div>

            <Progress
              value={imanLevel}
              className="h-2 w-full mt-1"
              indicatorClassName={imanLevel >= 75 ? "bg-emerald-500" : imanLevel >= 50 ? "bg-amber-500" : "bg-red-500"}
            />

            {isExpanded && (
              <div className="mt-2 text-xs text-white">
                <div className="flex justify-between w-full">
                  <span>Faith Points:</span>
                  <span className={getTextColor()}>
                    {currentPoints}/{totalPossiblePoints}
                  </span>
                </div>
                <div className="text-center mt-1 text-slate-300 text-[10px]">
                  {imanLevel >= 75
                    ? "Excellent faith level! Keep it up!"
                    : imanLevel >= 50
                      ? "Good faith level. Room for improvement."
                      : "Faith needs strengthening. Seek knowledge."}
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
