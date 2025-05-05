"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Heart, Wind, Feather, Moon, Sun, Info, BookOpen, Users } from "lucide-react"
import { InfoTooltip } from "@/components/info-tooltip"

interface SakaratulMawtSceneProps {
  state: "believer" | "disbeliever" | "neutral" // Different states for different experiences
  intensity: "low" | "medium" | "high" // Visual intensity
  interactive?: boolean // Whether to show interactive elements
}

export function SakaratulMawtScene({
  state = "neutral",
  intensity = "medium",
  interactive = true,
}: SakaratulMawtSceneProps) {
  const [showDetails, setShowDetails] = useState(false)
  const [soulReleased, setSoulReleased] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Show details after a short delay
    const timer = setTimeout(() => {
      setShowDetails(true)
    }, 1000)

    // Show soul release animation after a longer delay
    const soulTimer = setTimeout(() => {
      setSoulReleased(true)
    }, 3000)

    return () => {
      clearTimeout(timer)
      clearTimeout(soulTimer)
    }
  }, [])

  useEffect(() => {
    // Canvas animation for soul visualization
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Particle system for soul effect
    const particles: {
      x: number
      y: number
      radius: number
      color: string
      velocityY: number
      velocityX: number
      life: number
      maxLife: number
    }[] = []

    // Intensity affects number of particles
    const particleCount = {
      low: 30,
      medium: 60,
      high: 100,
    }[intensity]

    // Create initial particles
    for (let i = 0; i < particleCount; i++) {
      createParticle()
    }

    function createParticle() {
      // Start particles from the center area
      const x = canvas.width / 2 + (Math.random() - 0.5) * 100
      const y = canvas.height / 2 + (Math.random() - 0.5) * 50
      const radius = Math.random() * 2 + 1
      const life = 0
      const maxLife = 50 + Math.random() * 100

      // Color based on state
      let color
      if (state === "believer") {
        color = `rgba(${220 + Math.random() * 35}, ${220 + Math.random() * 35}, ${255}, ${0.5 + Math.random() * 0.5})`
      } else if (state === "disbeliever") {
        color = `rgba(${220 + Math.random() * 35}, ${50 + Math.random() * 50}, ${10 + Math.random() * 30}, ${0.5 + Math.random() * 0.5})`
      } else {
        color = `rgba(${200 + Math.random() * 55}, ${200 + Math.random() * 55}, ${200 + Math.random() * 55}, ${0.4 + Math.random() * 0.3})`
      }

      // Direction based on state and whether soul is released
      let velocityY, velocityX
      if (soulReleased) {
        if (state === "believer") {
          // Believer's soul moves upward
          velocityY = -1 - Math.random() * 2
          velocityX = -0.5 + Math.random()
        } else if (state === "disbeliever") {
          // Disbeliever's soul moves in chaotic patterns
          velocityY = -0.5 + Math.random() * 1
          velocityX = -1 + Math.random() * 2
        } else {
          // Neutral state
          velocityY = -0.5 - Math.random() * 1
          velocityX = -0.5 + Math.random()
        }
      } else {
        // Before release, particles move slightly
        velocityY = -0.1 + Math.random() * 0.2
        velocityX = -0.1 + Math.random() * 0.2
      }

      particles.push({
        x,
        y,
        radius,
        color,
        velocityY,
        velocityX,
        life,
        maxLife,
      })
    }

    function animate() {
      // Clear canvas with semi-transparent black for trail effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.life++

        if (p.life >= p.maxLife) {
          particles.splice(i, 1)
          i--
          createParticle()
          continue
        }

        // Calculate opacity based on life
        const opacity = 1 - p.life / p.maxLife

        // Update position
        p.y += p.velocityY
        p.x += p.velocityX

        // Draw particle
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color.replace(/[\d.]+\)$/g, `${opacity})`)
        ctx.fill()
      }

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      // Cleanup if needed
    }
  }, [state, intensity, soulReleased])

  // Determine background gradient based on state
  const bgGradient = {
    believer: "bg-gradient-to-b from-slate-800 via-slate-700 to-blue-900",
    disbeliever: "bg-gradient-to-b from-slate-900 via-slate-800 to-red-900",
    neutral: "bg-gradient-to-b from-slate-900 via-slate-800 to-slate-700",
  }[state]

  // Determine number of visual elements based on intensity
  const elementCount = {
    low: 5,
    medium: 10,
    high: 15,
  }[intensity]

  return (
    <Card className={`w-full h-[500px] overflow-hidden ${bgGradient} transition-colors duration-1000 border-slate-600`}>
      <CardContent className="p-0 h-full relative flex flex-col items-center justify-center">
        {/* Canvas for soul visualization */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Symbolic bed/deathbed (abstract representation) */}
        <div className="absolute bottom-20 w-full flex justify-center">
          <div
            className={`relative w-3/4 h-2 ${state === "believer" ? "bg-blue-500/30" : state === "disbeliever" ? "bg-red-500/30" : "bg-slate-500/30"}`}
          ></div>
        </div>

        {/* Heartbeat visualization */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={
              soulReleased
                ? { scale: [1, 0, 0], opacity: [1, 0.5, 0] }
                : {
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8],
                  }
            }
            transition={{
              duration: soulReleased ? 2 : 0.8,
              repeat: soulReleased ? 0 : Number.POSITIVE_INFINITY,
              repeatType: "loop",
            }}
          >
            <Heart
              className={`h-16 w-16 ${state === "believer" ? "text-blue-500/70" : state === "disbeliever" ? "text-red-500/70" : "text-slate-400/70"}`}
            />
          </motion.div>
        </div>

        {/* Soul departure visualization */}
        {soulReleased && (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0.7], y: state === "believer" ? -200 : state === "disbeliever" ? 100 : -100 }}
            transition={{ duration: 4, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          >
            <Feather
              className={`h-12 w-12 ${state === "believer" ? "text-blue-300" : state === "disbeliever" ? "text-red-300" : "text-slate-300"}`}
            />
          </motion.div>
        )}

        {/* Light/darkness elements */}
        <div className="absolute inset-0 pointer-events-none">
          {state === "believer"
            ? // Light elements for believer
              [...Array(elementCount)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    opacity: [0, 0.7, 0],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: i * 0.3,
                  }}
                >
                  <Sun className="text-yellow-200/30 h-8 w-8" />
                </motion.div>
              ))
            : state === "disbeliever"
              ? // Dark elements for disbeliever
                [...Array(elementCount)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      opacity: [0, 0.7, 0],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.3,
                    }}
                  >
                    <Moon className="text-slate-700 h-8 w-8" />
                  </motion.div>
                ))
              : // Neutral elements
                [...Array(elementCount)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      opacity: [0, 0.5, 0],
                      scale: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.3,
                    }}
                  >
                    <Wind className="text-slate-500/30 h-6 w-6" />
                  </motion.div>
                ))}
        </div>

        {/* Angels presence (symbolic, not depicting actual angels) */}
        {soulReleased && (
          <>
            {state === "believer" ? (
              // Gentle light for angels of mercy
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 bg-gradient-radial from-blue-300/20 to-transparent pointer-events-none"
              />
            ) : state === "disbeliever" ? (
              // Harsh shadows for angels of punishment
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 bg-gradient-radial from-red-900/20 to-transparent pointer-events-none"
              />
            ) : null}
          </>
        )}

        {/* Interactive information elements */}
        {interactive && (
          <>
            {/* Soul info - Move to bottom right */}
            <div className="absolute bottom-10 right-6 z-20">
              <InfoTooltip
                title="The Soul's Departure"
                content={
                  <>
                    <p>
                      In Islamic belief, death occurs when the Angel of Death (Malak al-Mawt) comes to take the soul.
                      The soul is gently drawn out for the believer, while it is harshly pulled for the disbeliever.
                    </p>
                  </>
                }
                reference="The Prophet (PBUH) said: 'When the believer is about to depart from this world, angels with faces as bright as the sun descend... Then the Angel of Death comes and sits at his head and says, 'O good soul, come out to forgiveness and pleasure from Allah!'"
                source="Narrated in Musnad Ahmad and Abu Dawud"
                position="left"
                iconClass="bg-blue-500/20 text-blue-400"
              >
                <Feather size={20} />
              </InfoTooltip>
            </div>

            {/* Angels info - Keep at top left but adjust position */}
            <div className="absolute top-10 left-6 z-20">
              <InfoTooltip
                title="Angels at Death"
                content={
                  <>
                    <p>
                      For the believer, angels of mercy come with white shrouds and good news. For the disbeliever,
                      angels with severe faces come. The Angel of Death (Malak al-Mawt) is responsible for taking the
                      soul as commanded by Allah.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'Say: The Angel of Death who has been entrusted with you will take your souls. Then to your Lord you will be returned.'"
                source="Quran 32:11"
                position="bottom"
                iconClass="bg-amber-500/20 text-amber-400"
              >
                <Users size={20} />
              </InfoTooltip>
            </div>

            {/* Last words info - Move to middle left */}
            <div className="absolute top-1/3 left-6 z-20">
              <InfoTooltip
                title="Last Words"
                content={
                  <>
                    <p>
                      Muslims are encouraged to prompt the dying person to say the testimony of faith (Shahada): "La
                      ilaha illa Allah" (There is no god but Allah). The Prophet Muhammad (PBUH) said that whoever's
                      last words are the testimony of faith will enter Paradise.
                    </p>
                  </>
                }
                reference="The Prophet (PBUH) said: 'He whose last words are La ilaha illa Allah will enter Paradise.'"
                source="Abu Dawud and authenticated by Al-Albani"
                position="right"
                iconClass="bg-green-500/20 text-green-400"
              >
                <BookOpen size={20} />
              </InfoTooltip>
            </div>

            {/* General info - Keep at bottom left */}
            <div className="absolute bottom-10 left-6 z-20">
              <InfoTooltip
                title="Sakaratul Mawt"
                content={
                  <>
                    <p>
                      Sakaratul Mawt refers to the agony or pangs of death - the difficult moments when the soul is
                      leaving the body. The Quran mentions this state and indicates that it can be difficult even for
                      the righteous, though it is eased for the believers.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'And the intoxication (sakrat) of death will bring the truth; that is what you were trying to avoid.'"
                source="Quran 50:19"
                position="top"
              >
                <Info size={20} />
              </InfoTooltip>
            </div>
          </>
        )}

        {/* Information overlay */}
        {showDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"
          >
            <div
              className={`${state === "believer" ? "bg-blue-950" : state === "disbeliever" ? "bg-red-950" : "bg-slate-900"} bg-opacity-80 p-6 rounded-lg max-w-md text-center`}
            >
              <h2 className="text-2xl font-semibold mb-4 text-white">Sakaratul Mawt (Moment of Death)</h2>
              <p className="mb-2 text-slate-200">
                {state === "believer"
                  ? "For the believer, death is eased. Angels of mercy come with white shrouds and good news of Allah's pleasure."
                  : state === "disbeliever"
                    ? "For the disbeliever, death is difficult. Angels with severe faces come, and the soul is extracted harshly."
                    : "The moment when the soul leaves the body, marking the transition from worldly life to the afterlife."}
              </p>
              <p className="text-sm text-slate-400 italic">
                "And the intoxication of death will bring the truth; that is what you were trying to avoid."
                <br />— Quran 50:19
              </p>
              {interactive && (
                <p className="text-xs text-blue-400 mt-4">Click on the icons around the scene to learn more</p>
              )}
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}
