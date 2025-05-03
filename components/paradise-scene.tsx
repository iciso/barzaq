"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import {
  Sparkles,
  Cloud,
  Droplets,
  Info,
  Home,
  Trees,
  GrapeIcon as Grapes,
  Users,
  DoorOpenIcon as Gate,
} from "lucide-react"
import { InfoTooltip } from "@/components/info-tooltip"

interface ParadiseSceneProps {
  level: "firdaus" | "adn" | "naim" | "general" // Different levels of Paradise
  intensity: "low" | "medium" | "high" // Visual intensity
  interactive?: boolean // Whether to show interactive elements
}

export function ParadiseScene({ level = "general", intensity = "medium", interactive = true }: ParadiseSceneProps) {
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    // Show details after a short delay
    const timer = setTimeout(() => {
      setShowDetails(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Determine background gradient based on level
  const bgGradient = {
    firdaus: "bg-gradient-to-b from-emerald-400 via-emerald-300 to-emerald-200",
    adn: "bg-gradient-to-b from-green-400 via-teal-300 to-cyan-200",
    naim: "bg-gradient-to-b from-teal-400 via-cyan-300 to-sky-200",
    general: "bg-gradient-to-b from-emerald-500 via-teal-400 to-cyan-300",
  }[level]

  // Determine number of visual elements based on intensity
  const elementCount = {
    low: 5,
    medium: 10,
    high: 15,
  }[intensity]

  return (
    <Card className={`w-full h-[500px] overflow-hidden ${bgGradient} transition-colors duration-1000 border-amber-300`}>
      <CardContent className="p-0 h-full relative flex flex-col items-center justify-center">
        {/* Rivers of Paradise */}
        <div className="absolute bottom-0 w-full">
          <div className="relative h-20">
            {/* Water river */}
            <motion.div
              className="absolute bottom-0 w-full h-12 bg-gradient-to-r from-blue-300 via-blue-400 to-blue-300 opacity-70"
              animate={{
                x: [0, -20, 0],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />

            {/* Milk river */}
            <motion.div
              className="absolute bottom-12 w-full h-8 bg-gradient-to-r from-slate-50 via-white to-slate-50 opacity-60"
              animate={{
                x: [0, 20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />

            {/* Honey river */}
            <motion.div
              className="absolute bottom-16 w-full h-4 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 opacity-50"
              animate={{
                x: [0, -15, 0],
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />
          </div>
        </div>

        {/* Gardens and trees */}
        <div className="absolute inset-x-0 bottom-20 flex justify-around">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="relative">
              {/* Tree trunk */}
              <div className="w-4 h-24 bg-amber-800 rounded-sm mx-auto" />

              {/* Tree foliage */}
              <motion.div
                className="w-24 h-24 bg-emerald-600 rounded-full absolute -top-12 -left-10"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                  delay: i * 0.5,
                }}
              />

              {/* Fruits */}
              {[...Array(3)].map((_, j) => (
                <motion.div
                  key={j}
                  className="w-3 h-3 bg-amber-500 rounded-full absolute"
                  style={{
                    top: `-${5 + j * 5}px`,
                    left: `${10 + j * 5}px`,
                  }}
                  animate={{
                    y: [0, 3, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                    delay: j * 0.3,
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Palaces in the distance */}
        <div className="absolute top-20 inset-x-0 flex justify-around">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="relative">
              {/* Palace base */}
              <div
                className="w-20 h-32 bg-white bg-opacity-70 rounded-t-lg"
                style={{
                  boxShadow: "0 0 15px rgba(255, 255, 255, 0.5)",
                }}
              />

              {/* Palace dome */}
              <div
                className="w-16 h-16 bg-amber-300 rounded-full absolute -top-8 left-2"
                style={{
                  boxShadow: "0 0 10px rgba(245, 158, 11, 0.5)",
                }}
              />

              {/* Palace windows */}
              {[...Array(4)].map((_, j) => (
                <div
                  key={j}
                  className="w-3 h-5 bg-cyan-200 absolute rounded-t-lg"
                  style={{
                    top: `${10 + (j % 2) * 15}px`,
                    left: `${5 + Math.floor(j / 2) * 10}px`,
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Light rays */}
        <div className="absolute inset-0 bg-gradient-radial from-yellow-200 to-transparent opacity-30" />

        {/* Sparkles */}
        {[...Array(elementCount)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${Math.random() * 80}%`,
              left: `${Math.random() * 90}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.3,
            }}
          >
            <Sparkles className="text-amber-200 h-4 w-4" />
          </motion.div>
        ))}

        {/* Clouds */}
        {[...Array(Math.floor(elementCount / 3))].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${10 + Math.random() * 20}%`,
              left: `-10%`,
            }}
            animate={{
              x: ["0%", "120%"],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 5,
            }}
          >
            <Cloud className="text-white text-opacity-70 h-10 w-10" />
          </motion.div>
        ))}

        {/* Water droplets near rivers */}
        {[...Array(Math.floor(elementCount / 2))].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              bottom: `${5 + Math.random() * 15}%`,
              left: `${Math.random() * 90}%`,
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 1,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.2,
            }}
          >
            <Droplets className="text-blue-200 h-3 w-3" />
          </motion.div>
        ))}

        {/* Interactive information elements */}
        {interactive && (
          <>
            {/* Rivers info */}
            <div className="absolute bottom-10 right-6 z-20">
              <InfoTooltip
                title="Rivers of Paradise"
                content={
                  <>
                    <p>
                      The Quran mentions four types of rivers in Paradise: rivers of water that never changes in taste,
                      rivers of milk whose taste never changes, rivers of wine (that is non-intoxicating and delicious),
                      and rivers of pure honey.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'Therein are rivers of water that never changes, rivers of milk whose taste never changes, rivers of wine delicious to those who drink, and rivers of purified honey.'"
                source="Quran 47:15"
                position="top"
                iconClass="bg-blue-500/20 text-blue-400"
              >
                <Droplets size={20} />
              </InfoTooltip>
            </div>

            {/* Palaces info */}
            <div className="absolute top-10 left-6 z-20">
              <InfoTooltip
                title="Palaces of Paradise"
                content={
                  <>
                    <p>
                      The believers will have magnificent palaces in Paradise made of gold, silver, and precious stones.
                      The Prophet Muhammad (PBUH) described palaces with rooms that can be seen from the outside and
                      outside from within.
                    </p>
                  </>
                }
                reference="The Prophet (PBUH) said: 'In Paradise, the believer will have a tent made of a single hollow pearl, sixty miles high. The believer will have wives therein, whom he will visit in turn, and they will not see one another.'"
                source="Sahih al-Bukhari 4879"
                position="right"
                iconClass="bg-amber-500/20 text-amber-400"
              >
                <Home size={20} />
              </InfoTooltip>
            </div>

            {/* Gardens info */}
            <div className="absolute bottom-40 left-6 z-20">
              <InfoTooltip
                title="Gardens of Paradise"
                content={
                  <>
                    <p>
                      Paradise is described as having beautiful gardens with abundant shade, flowing springs, and lush
                      vegetation. The trees of Paradise are of immense beauty, with some so large that a rider could
                      travel in their shade for a hundred years.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'But those who feared their Lord will be driven to Paradise in groups until, when they reach it while its gates have been opened and its keepers say, 'Peace be upon you; you have become pure; so enter it to abide eternally therein.'"
                source="Quran 39:73"
                position="right"
                iconClass="bg-green-500/20 text-green-400"
              >
                <Trees size={20} />
              </InfoTooltip>
            </div>

            {/* Fruits info */}
            <div className="absolute top-40 right-6 z-20">
              <InfoTooltip
                title="Fruits of Paradise"
                content={
                  <>
                    <p>
                      Paradise contains fruits of every kind, many familiar to us and others unique to Paradise. These
                      fruits are abundant, in constant supply (not seasonal), and easily accessible. They have perfect
                      taste and provide nourishment without any harmful effects.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'And fruit of what they select, And the meat of fowl, from whatever they desire.'"
                source="Quran 56:20-21"
                position="left"
                iconClass="bg-red-500/20 text-red-400"
              >
                <Grapes size={20} />
              </InfoTooltip>
            </div>

            {/* Companions info */}
            <div className="absolute top-80 left-1/2 -translate-x-1/2 z-20">
              <InfoTooltip
                title="Companions in Paradise"
                content={
                  <>
                    <p>
                      The people of Paradise will be reunited with their believing family members. Additionally, the
                      Quran mentions the Hur al-'Ayn, fair companions with beautiful eyes created specifically for
                      Paradise, as well as immortal youths who serve the inhabitants.
                    </p>
                  </>
                }
                reference="Allah says in the Quran: 'And [for them are] fair women with large, [beautiful] eyes, The likenesses of pearls well-protected, As reward for what they used to do.'"
                source="Quran 56:22-24"
                position="top"
                iconClass="bg-purple-500/20 text-purple-400"
              >
                <Users size={20} />
              </InfoTooltip>
            </div>

            {/* Gates info */}
            <div className="absolute top-10 right-6 z-20">
              <InfoTooltip
                title="Gates of Paradise"
                content={
                  <>
                    <p>
                      Paradise has eight gates, each designated for people who excelled in particular acts of worship.
                      For example, one gate (Ar-Rayyan) is for those who fasted regularly, another for those who gave
                      charity, and another for those who prayed abundantly.
                    </p>
                  </>
                }
                reference="The Prophet (PBUH) said: 'Whoever spends a pair of something in Allah's cause will be called from the gates of Paradise... Whoever is among the people who fast will be called from the gate of Ar-Rayyan.'"
                source="Sahih al-Bukhari 1897"
                position="left"
                iconClass="bg-yellow-500/20 text-yellow-400"
              >
                <Gate size={20} />
              </InfoTooltip>
            </div>

            {/* General info */}
            <div className="absolute bottom-10 left-6 z-20">
              <InfoTooltip
                title="About Paradise"
                content={
                  <>
                    <p>
                      Paradise (Jannah) is the eternal abode of reward prepared for the believers. It contains pleasures
                      beyond imagination, with no fatigue, hardship, or negative emotions. The greatest blessing will be
                      seeing Allah, a joy that surpasses all other pleasures.
                    </p>
                  </>
                }
                reference="The Prophet (PBUH) said: 'Allah has prepared for His righteous slaves what no eye has seen, no ear has heard, and no human heart has conceived.'"
                source="Sahih al-Bukhari 3244"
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
            className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center"
          >
            <div className="bg-white bg-opacity-90 p-6 rounded-lg max-w-md text-center">
              <h2 className="text-2xl font-semibold mb-4 text-emerald-700">
                {level === "firdaus"
                  ? "Jannat Al-Firdaus"
                  : level === "adn"
                    ? "Jannat Al-Adn"
                    : level === "naim"
                      ? "Jannat Al-Naim"
                      : "Gardens of Paradise"}
              </h2>
              <p className="mb-2 text-slate-700">
                {level === "firdaus"
                  ? "The highest level of Paradise, directly beneath Allah's Throne."
                  : level === "adn"
                    ? "The Gardens of Perpetual Residence, a beautiful abode for the righteous."
                    : level === "naim"
                      ? "The Gardens of Delight, filled with pleasures beyond imagination."
                      : "Gardens beneath which rivers flow, where the righteous will dwell eternally."}
              </p>
              <p className="text-sm text-slate-500 italic">
                "Indeed, those who have believed and done righteous deeds - they will have the Gardens of Paradise as a
                lodging."
                <br />— Quran 18:107
              </p>
              {interactive && (
                <p className="text-xs text-emerald-600 mt-4">Click on the icons around the scene to learn more</p>
              )}
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}
