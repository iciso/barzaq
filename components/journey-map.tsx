"use client"

import type { ComponentType } from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Map } from "lucide-react"
import { afterlifeStages } from "@/lib/stages"
import type { AfterlifeStage } from "@/lib/types"
import * as LucideIcons from "lucide-react"

interface JourneyMapProps {
  currentStage: AfterlifeStage
}

export function JourneyMap({ currentStage }: JourneyMapProps) {
  const [open, setOpen] = useState(false)

  // Dynamic icon component renderer
  const renderIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as ComponentType<{ className?: string }> | undefined
    return IconComponent ? <IconComponent className="h-5 w-5" /> : null
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="absolute top-28 left-4 z-10 bg-slate-800/50 hover:bg-slate-700/50 border-amber-600/50"
          aria-label="View afterlife journey map"
        >
          <Map className="h-5 w-5 text-amber-500" />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-slate-800 text-white border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-xl text-amber-500">Journey Through the Afterlife</DialogTitle>
          <DialogDescription className="text-slate-300">
            Your progress through the stages of the Islamic afterlife
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="relative">
            {/* Journey path line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-amber-600/30" />

            {/* Journey stages */}
            <div className="space-y-8 ml-4 pl-6">
              {afterlifeStages.map((stage, index) => {
                const isCurrentStage = stage.id === currentStage
                const isPastStage = afterlifeStages.findIndex((s) => s.id === currentStage) > index

                return (
                  <div key={stage.id} className="relative">
                    {/* Stage marker */}
                    <div
                      className={`absolute left-0 w-8 h-8 rounded-full -translate-x-[20px] flex items-center justify-center ${
                        isCurrentStage
                          ? "bg-amber-500 text-slate-900"
                          : isPastStage
                            ? "bg-amber-600/70 text-white"
                            : "bg-slate-600 text-slate-400"
                      }`}
                    >
                      {renderIcon(stage.icon)}
                    </div>

                    {/* Stage content */}
                    <div
                      className={`${isCurrentStage ? "text-amber-500 font-medium" : isPastStage ? "text-slate-300" : "text-slate-500"}`}
                    >
                      <h3 className="text-base font-medium">{stage.title}</h3>
                      <p className="text-sm opacity-80">{stage.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
