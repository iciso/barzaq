"use client"

import { useState, useEffect } from "react"

interface TypingAnimationProps {
  text: string
  onComplete?: () => void
  speed?: number
}

export function TypingAnimation({ text, onComplete, speed = 30 }: TypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, speed)

      return () => clearTimeout(timeout)
    } else if (!isComplete) {
      setIsComplete(true)
      onComplete?.()
    }
  }, [currentIndex, text, speed, isComplete, onComplete])

  // Reset when text changes
  useEffect(() => {
    setDisplayedText("")
    setCurrentIndex(0)
    setIsComplete(false)
  }, [text])

  return (
    <>
      {displayedText}
      {currentIndex < text.length && <span className="inline-block w-2 h-4 ml-1 bg-current animate-pulse" />}
    </>
  )
}
