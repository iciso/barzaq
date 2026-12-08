"use client"

import type { ComponentType } from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import type { StageInfo } from "@/lib/types"
import * as LucideIcons from "lucide-react"

interface StageScreenProps {
  stage: StageInfo
  onContinue: () => void
}

export function StageScreen({ stage, onContinue }: StageScreenProps) {
  const [showQuote, setShowQuote] = useState(false)

  useEffect(() => {
    // Show quote after 1.5 seconds
    const timer = setTimeout(() => {
      setShowQuote(true)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  // Dynamic icon component renderer
  const renderIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as ComponentType<{ className?: string }> | undefined
    return IconComponent ? <IconComponent className="h-12 w-12" /> : null
  }

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-amber-500/20 p-4 rounded-full text-amber-500">{renderIcon(stage.icon)}</div>
        </div>
        <CardTitle className="text-2xl font-bold text-amber-500">{stage.title}</CardTitle>
        <CardDescription className="text-slate-300 text-lg">{stage.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="bg-slate-700 p-6 rounded-lg"
        >
          <p className="text-slate-200 leading-relaxed">{stage.longDescription}</p>
        </motion.div>

        {showQuote && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-slate-700/50 p-4 rounded-md"
          >
            <p className="text-amber-300 italic">
              "{stage.quoteText}"
              <br />— {stage.quoteSource}
            </p>
          </motion.div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={onContinue} className="w-full bg-amber-600 hover:bg-amber-700 text-white">
          Continue
        </Button>
      </CardFooter>
    </Card>
  )
}
