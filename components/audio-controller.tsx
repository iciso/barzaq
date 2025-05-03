"use client"

import { useEffect, useRef } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AudioControllerProps {
  ambientSoundUrl?: string
  enableSound: boolean
  onToggleSound: () => void
}

export function AudioController({
  ambientSoundUrl = "/sounds/ambient-grave.mp3",
  enableSound,
  onToggleSound,
}: AudioControllerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio element if it doesn't exist
    if (!audioRef.current) {
      audioRef.current = new Audio(ambientSoundUrl)
      audioRef.current.loop = true
      audioRef.current.volume = 0.3
    }

    // Play or pause based on enableSound prop
    if (enableSound) {
      audioRef.current.play().catch((err) => {
        console.log("Audio playback prevented by browser:", err)
      })
    } else if (audioRef.current) {
      audioRef.current.pause()
    }

    // Cleanup on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [enableSound, ambientSoundUrl])

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onToggleSound}
      className="absolute top-4 right-4 z-10 bg-slate-800/50 hover:bg-slate-700/50"
      aria-label={enableSound ? "Mute sound" : "Enable sound"}
    >
      {enableSound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </Button>
  )
}
