"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Flame, Wind, Info, Skull, Utensils, Layers, Shield, DoorOpenIcon as Gate } from "lucide-react"
import { InfoTooltip } from "@/components/info-tooltip"

interface HellfireSceneProps {
  level: "jahannam" | "jahim" | "saqar" | "general" // Different levels of Hellfire
  intensity: "low" | "medium" | "high" // Visual intensity
  interactive?: boolean // Whether to show interactive elements
}

export function HellfireScene({ level = "general", intensity = "medium", interactive = true }: HellfireSceneProps) {
  const [showDetails, setShowDetails] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Show details after a short delay
    const timer = setTimeout(() => {
      setShowDetails(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Fire animation on canvas
    const canvasElement = canvasRef.current
    if (!canvasElement) return

    const context = canvasElement.getContext("2d")
    if (!context) return

    // Capture narrowed, non-null references for the animation callbacks.
    const canvas = canvasElement
    const ctx = context

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Particle system for fire effect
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
      low: 50,
      medium: 100,
      high: 150,
    }[intensity]

    // Create initial particles
    for (let i = 0; i < particleCount; i++) {
      createParticle()
    }

    function createParticle() {
      const x = Math.random() * canvas.width
      const y = canvas.height + Math.random() * 20
      const radius = Math.random() * 3 + 1
      const life = 0
      const maxLife = 50 + Math.random() * 100

      // Color based on level
      let color
      if (level === "jahannam") {
        color = `rgba(${220 + Math.random() * 35}, ${50 + Math.random() * 50}, ${10 + Math.random() * 30}, ${0.5 + Math.random() * 0.5})`
      } else if (level === "jahim") {
        color = `rgba(${200 + Math.random() * 55}, ${20 + Math.random() * 30}, ${20 + Math.random() * 40}, ${0.6 + Math.random() * 0.4})`
      } else if (level === "saqar") {
        color = `rgba(${180 + Math.random() * 75}, ${10 + Math.random() * 20}, ${30 + Math.random() * 50}, ${0.7 + Math.random() * 0.3})`
      } else {
        color = `rgba(${200 + Math.random() * 55}, ${30 + Math.random() * 40}, ${20 + Math.random() * 40}, ${0.6 + Math.random() * 0.4})`
      }

      particles.push({
        x,
        y,
        radius,
        color,
        velocityY: -1 - Math.random() * 2,
        velocityX: -0.5 + Math.random(),
        life,
        maxLife,
      })
    }

    function animate() {
      // Clear canvas with semi-transparent black for trail effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)"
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
  }, [level, intensity])

  // Determine background gradient based on level
  const bgGradient = {
    jahannam: "bg-gradient-to-b from-red-900 via-red-800 to-red-950",
    jahim: "bg-gradient-to-b from-red-950 via-red-900 to-black",
    saqar: "bg-gradient-to-b from-orange-950 via-red-950 to-black",
    general: "bg-gradient-to-b from-red-800 via-red-900 to-red-950",
  }[level]

  // Determine number of visual elements based on intensity
  const elementCount = {
    low: 5,
    medium: 10,
    high: 15,
  }[intensity]

  return (
    <Card className={`w-full h-[500px] overflow-hidden ${bgGradient} transition-colors duration-1000 border-red-900`}>
      <CardContent className="p-0 h-full relative flex flex-col items-center justify-center">
        {/* Canvas for fire animation */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Layers of Hellfire */}
        <div className="absolute bottom-0 w-full">
          <div className="relative h-40">
            {/* Bottom layer */}
            <motion.div
              className="absolute bottom-0 w-full h-20 bg-gradient-to-r from-red-950 via-red-900 to-red-950"
              animate={{
                x: [0, -20, 0],
              }}
              transition={{
                duration: 8,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />

            {/* Middle layer */}
            <motion.div
              className="absolute bottom-16 w-full h-16 bg-gradient-to-r from-red-900 via-orange-900 to-red-900"
              animate={{
                x: [0, 20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />

            {/* Top layer */}
            <motion.div
              className="absolute bottom-28 w-full h-12 bg-gradient-to-r from-orange-800 via-red-800 to-orange-800"
              animate={{
                x: [0, -15, 0],
              }}
              transition={{
                duration: 7,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />
          </div>
        </div>

        {/* Flames */}
        {[...Array(elementCount)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-40"
            style={{
              left: `${(i * 100) / elementCount}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 1.5 + Math.random(),
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
            }}
          >
            <Flame
              className="text-orange-500"
              size={30 + Math.random() * 20}
              style={{
                filter: "drop-shadow(0 0 5px rgba(255, 100, 0, 0.8))",
              }}
            />
          </motion.div>
        ))}

        {/* Smoke */}
        {[...Array(Math.floor(elementCount / 2))].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-60"
            style={{
              left: `${10 + (i * 80) / elementCount}%`,
            }}
            animate={{
              y: [0, -100],
              opacity: [0.8, 0],
              scale: [1, 2],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              delay: i * 0.5,
            }}
          >
            <div
              className="w-10 h-10 rounded-full bg-gray-800 bg-opacity-40"
              style={{
                filter: "blur(5px)",
              }}
            />
          </motion.div>
        ))}

        {/* Hot wind */}
        {[...Array(Math.floor(elementCount / 3))].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${30 + Math.random() * 40}%`,
              left: `-10%`,
            }}
            animate={{
              x: ["0%", "120%"],
            }}
            transition={{
              duration: 10 + Math.random() * 5,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 3,
            }}
          >
            <Wind className="text-orange-700 text-opacity-40 h-8 w-8" />
          </motion.div>
        ))}

        {/* Gates visualization */}
        <div className="absolute top-10 w-full flex justify-center">
          <div className="relative w-3/4 h-20">
            {[...Array(7)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-0 w-12 h-20 bg-red-950 border-2 border-red-800 rounded-t-lg"
                style={{
                  left: `calc(${(i * 100) / 6}% - 24px)`,
                  zIndex: 7 - i,
                }}
                animate={{
                  rotateY: [0, 10, 0, -10, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.5,
                }}
              >
                <div className="w-2 h-2 bg-orange-500 rounded-full absolute top-2 left-5" />
                <div className="w-full h-0.5 bg-orange-800 absolute top-8" />
                <div className="w-full h-0.5 bg-orange-800 absolute top-12" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive information elements */}
        {interactive && (
          <>
            {/* Fire info */}
            <div className="absolute bottom-10 right-6 z-20">
              <InfoTooltip
                title="Fire of Jahannam"
                content={
                  <>
                    <p>
                      The fire of Hellfire is described as being many times hotter than worldly fire. The Prophet
                      Muhammad (PBUH) mentioned that it is seventy times more intense than the fire of this world, with
                      each of those seventy having the same intensity as worldly fire.
                    </p>
                  </>
                }
                reference="The Prophet (PBUH) said: 'Your fire (worldly fire) is one seventieth part of the Fire of Hell.' Someone asked, 'O Messenger of Allah, even so it would have been enough!' He said: 'It is as if sixty-nine equal portions were added to the fire of this world.'"
                source="Sahih al-Bukhari 3265"
                position="top"
                iconClass="bg-orange-500/20 text-orange-400"
              >
                <Flame size={20} />
              </InfoTooltip>
            </div>

            {/* Levels info */}
            <div className="absolute top-10 left-6 z-20">
              <InfoTooltip
                title="Levels of Hellfire"
                content={
                  <>
                    <p>
                      Hellfire has seven levels or gates, each for different categories of sinners. From top to bottom,
                      they are: Jahannam, Ladha, Hutamah, Sa'ir, Saqar, Jahim, and Hawiyah. The lowest level, Hawiyah,
                      is reserved for the hypocrites who outwardly professed faith while concealing disbelief.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'It [Hellfire] has seven gates; for each gate is a portion [of them] designated.'"
                source="Quran 15:44"
                position="right"
                iconClass="bg-red-500/20 text-red-400"
              >
                <Layers size={20} />
              </InfoTooltip>
            </div>

            {/* Punishment info */}
            <div className="absolute bottom-40 left-6 z-20">
              <InfoTooltip
                title="Punishments in Hellfire"
                content={
                  <>
                    <p>
                      The Quran and Hadith describe various punishments in Hellfire, including drinking boiling water,
                      wearing garments of fire, and being bound in chains. The punishment corresponds to the sins
                      committed, with different parts of the body being punished according to how they were used in
                      disobedience to Allah.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'Those who disbelieve will have cut out for them garments of fire. Poured upon their heads will be scalding water by which is melted that within their bellies and [their] skins.'"
                source="Quran 22:19-20"
                position="right"
                iconClass="bg-yellow-500/20 text-yellow-400"
              >
                <Skull size={20} />
              </InfoTooltip>
            </div>

            {/* Food info */}
            <div className="absolute top-40 right-6 z-20">
              <InfoTooltip
                title="Food and Drink of Hellfire"
                content={
                  <>
                    <p>
                      The food of Hellfire includes Zaqqum, a thorny tree with bitter fruit that boils in the bellies
                      like scalding oil, and Dari', a dry, bitter, thorny plant that neither nourishes nor satisfies
                      hunger. The drink includes Hamim (scalding water) and Ghassaq (discharge from the wounds of
                      Hellfire's inhabitants).
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'Indeed, the tree of zaqqum is food for the sinful. Like murky oil, it boils within bellies, like the boiling of scalding water.'"
                source="Quran 44:43-46"
                position="left"
                iconClass="bg-green-500/20 text-green-400"
              >
                <Utensils size={20} />
              </InfoTooltip>
            </div>

            {/* Guardians info */}
            <div className="absolute top-80 left-1/2 -translate-x-1/2 z-20">
              <InfoTooltip
                title="Guardians of Hellfire"
                content={
                  <>
                    <p>
                      The guardians of Hellfire are powerful, stern angels called the Zabaniyah. They never disobey
                      Allah's commands and carry out their duties without hesitation. Their leader is an angel named
                      Malik, who is mentioned in the Quran. There are nineteen such guardians mentioned in Surah
                      Al-Muddathir.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'And they will call, 'O Malik, let your Lord put an end to us!' He will say, 'Indeed, you will remain.'"
                source="Quran 43:77"
                position="top"
                iconClass="bg-purple-500/20 text-purple-400"
              >
                <Shield size={20} />
              </InfoTooltip>
            </div>

            {/* Gates info */}
            <div className="absolute top-10 right-6 z-20">
              <InfoTooltip
                title="Gates of Hellfire"
                content={
                  <>
                    <p>
                      Hellfire has seven gates, each designated for specific types of sinners. These gates will be
                      closed upon the inhabitants, as mentioned in the Quran: "Upon them is fire closed over." The gates
                      represent different levels of punishment corresponding to different degrees of sin.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'And indeed, Hell is the promised place for them all. It has seven gates; for each gate is a portion [of them] designated.'"
                source="Quran 15:43-44"
                position="left"
                iconClass="bg-gray-500/20 text-gray-400"
              >
                <Gate size={20} />
              </InfoTooltip>
            </div>

            {/* General info */}
            <div className="absolute bottom-10 left-6 z-20">
              <InfoTooltip
                title="About Hellfire"
                content={
                  <>
                    <p>
                      Hellfire (Jahannam) is the abode of punishment for disbelievers and sinners. It is characterized
                      by intense heat, various forms of punishment, and eternal suffering for disbelievers. However,
                      Muslims who committed major sins may be punished temporarily before eventually entering Paradise
                      through Allah's mercy or intercession.
                    </p>
                  </>
                }
                reference="The Prophet (PBUH) said: 'Whoever has faith equal to the weight of a grain of mustard seed in his heart will be taken out of Hell.'"
                source="Sahih al-Bukhari 44"
                position="right"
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
            <div className="bg-black bg-opacity-80 p-6 rounded-lg max-w-md text-center">
              <h2 className="text-2xl font-semibold mb-4 text-red-500">
                {level === "jahannam"
                  ? "Jahannam"
                  : level === "jahim"
                    ? "Al-Jahim"
                    : level === "saqar"
                      ? "Saqar"
                      : "The Fire"}
              </h2>
              <p className="mb-2 text-slate-200">
                {level === "jahannam"
                  ? "The first level of Hellfire, where sinful believers may be punished temporarily."
                  : level === "jahim"
                    ? "A deeper level of Hellfire with intense flames."
                    : level === "saqar"
                      ? "A severe level that leaves nothing and spares nothing."
                      : "The abode of punishment with seven gates, each for a specific category of sinners."}
              </p>
              <p className="text-sm text-slate-400 italic">
                "Indeed, Hell is lying in wait. For the transgressors, a place of return."
                <br />— Quran 78:21-22
              </p>
              {interactive && (
                <p className="text-xs text-red-600 mt-4">Click on the icons around the scene to learn more</p>
              )}
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}
