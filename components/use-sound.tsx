"use client"

import { useCallback, useRef } from "react"

interface UseSoundOptions {
  volume?: number
  enabled?: boolean
}

export function useSound(soundUrl: string, options: UseSoundOptions = {}) {
  const { volume = 1.0, enabled = true } = options
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const play = useCallback(() => {
    if (!enabled) return

    try {
      if (!audioRef.current) {
        audioRef.current = new Audio(soundUrl)
        audioRef.current.volume = volume
      }

      // Reset and play
      audioRef.current.currentTime = 0
      audioRef.current.play().catch((err) => {
        // Silently fail - this is often due to user not interacting with the page yet
        console.log("Audio play failed:", err)
      })
    } catch (error) {
      console.error("Error playing sound:", error)
    }
  }, [soundUrl, volume, enabled])

  return play
}
