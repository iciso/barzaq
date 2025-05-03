"use client"

import { useEffect, useRef } from "react"

interface VisualEffectsProps {
  graveState: "neutral" | "expanded" | "constricted"
  lightLevel: "dark" | "dim" | "light"
}

export function VisualEffects({ graveState, lightLevel }: VisualEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw based on grave state and light level
    if (lightLevel === "light") {
      drawLightParticles(ctx, canvas.width, canvas.height)
    } else if (lightLevel === "dark") {
      drawDarkness(ctx, canvas.width, canvas.height)
    }

    if (graveState === "constricted") {
      drawConstriction(ctx, canvas.width, canvas.height)
    } else if (graveState === "expanded") {
      drawExpansion(ctx, canvas.width, canvas.height)
    }
  }, [graveState, lightLevel])

  // Draw light particles (for blessed state)
  const drawLightParticles = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.globalAlpha = 0.4

    for (let i = 0; i < 50; i++) {
      const x = Math.random() * width
      const y = Math.random() * height
      const radius = Math.random() * 2 + 1

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 3)
      gradient.addColorStop(0, "rgba(255, 255, 200, 0.8)")
      gradient.addColorStop(1, "rgba(255, 255, 200, 0)")

      ctx.beginPath()
      ctx.arc(x, y, radius * 3, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()
    }

    ctx.globalAlpha = 1
  }

  // Draw darkness (for punishment state)
  const drawDarkness = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)"
    ctx.fillRect(0, 0, width, height)

    // Add some ominous shadows
    for (let i = 0; i < 10; i++) {
      const x = Math.random() * width
      const y = Math.random() * height
      const radius = Math.random() * 50 + 20

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
      gradient.addColorStop(0, "rgba(0, 0, 0, 0.7)")
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)")

      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()
    }
  }

  // Draw constriction effect
  const drawConstriction = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = "rgba(139, 0, 0, 0.3)"
    ctx.lineWidth = 15

    // Draw constricting lines
    for (let i = 0; i < 8; i++) {
      ctx.beginPath()
      ctx.moveTo(0, (i * height) / 8)
      ctx.lineTo(width, (i * height) / 8)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo((i * width) / 8, 0)
      ctx.lineTo((i * width) / 8, height)
      ctx.stroke()
    }
  }

  // Draw expansion effect
  const drawExpansion = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = "rgba(255, 255, 200, 0.2)"
    ctx.lineWidth = 2

    // Draw expanding circles
    for (let i = 1; i <= 5; i++) {
      const radius = ((i / 5) * Math.min(width, height)) / 2

      ctx.beginPath()
      ctx.arc(width / 2, height / 2, radius, 0, Math.PI * 2)
      ctx.stroke()
    }
  }

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />
}
