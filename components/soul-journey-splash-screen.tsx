"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight, Info } from "lucide-react"
import { ProgressStepper } from "./progress-stepper"
import { InfoTooltip } from "./info-tooltip"
// import { useSound } from "./use-sound" // Removed

// Define the substages for better organization
type SubStage = "introduction" | "believer-experience" | "disbeliever-experience" | "exploration" | "complete"

interface SoulJourneySplashScreenProps {
  onComplete: () => void
}

export function SoulJourneySplashScreen({ onComplete }: SoulJourneySplashScreenProps) {
  const [subStage, setSubStage] = useState<SubStage>("introduction")
  const [showTooltip, setShowTooltip] = useState(false)
  // const { play: playTransition } = useSound("/sounds/transition.mp3") // Removed

  // Define steps for the progress stepper
  const steps = [
    { id: "introduction", label: "Introduction" },
    { id: "believer-experience", label: "Believer Experience" },
    { id: "disbeliever-experience", label: "Disbeliever Experience" },
    { id: "exploration", label: "Exploration" },
  ]

  // Get the current step index for the progress stepper
  const currentStepIndex = steps.findIndex((step) => step.id === subStage)

  // Handle advancing to the next substage
  const handleNext = () => {
    // playTransition() // Removed

    if (subStage === "introduction") {
      setSubStage("believer-experience")
    } else if (subStage === "believer-experience") {
      setSubStage("disbeliever-experience")
    } else if (subStage === "disbeliever-experience") {
      setSubStage("exploration")
    } else if (subStage === "exploration") {
      setSubStage("complete")
      onComplete()
    }
  }

  // If we've completed all substages, trigger the onComplete callback
  useEffect(() => {
    if (subStage === "complete") {
      onComplete()
    }
  }, [subStage, onComplete])

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={subStage}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl mx-auto p-4"
      >
        <Card className="bg-gradient-to-br from-sky-50 to-indigo-50 border-none shadow-lg overflow-hidden">
          <CardContent className="p-6">
            {/* Progress Stepper */}
            <div className="mb-6">
              <ProgressStepper steps={steps} currentStep={currentStepIndex} />
            </div>

            {subStage === "introduction" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-indigo-900">Journey of the Soul</h2>
                  <InfoTooltip
                    content="After death, the soul begins its journey through various realms before reaching its temporary abode in Barzakh."
                    open={showTooltip}
                    onOpenChange={setShowTooltip}
                  >
                    <Button variant="ghost" size="icon" onClick={() => setShowTooltip(!showTooltip)}>
                      <Info className="h-5 w-5 text-indigo-600" />
                    </Button>
                  </InfoTooltip>
                </div>

                <div className="prose prose-indigo max-w-none">
                  <p className="text-indigo-800">
                    After death, the soul separates from the body and begins its journey. The experience differs greatly
                    between believers and disbelievers.
                  </p>

                  <blockquote className="bg-white/50 p-4 border-l-4 border-indigo-500 my-4">
                    <p className="italic text-indigo-900">
                      "Then why, when the soul at death reaches the throat, And you are at that time looking on, And We
                      are nearer to him than you, but you do not see."
                    </p>
                    <footer className="text-sm text-indigo-700">Quran 56:83-85</footer>
                  </blockquote>

                  <p className="text-indigo-800">
                    <span className="font-semibold">For believers</span>, the soul is gently drawn out by angels with
                    bright faces, carrying it upward through the heavens where it is welcomed.
                  </p>

                  <p className="text-indigo-800">
                    <span className="font-semibold">For disbelievers</span>, the soul is painfully extracted, and its
                    journey upward is blocked at each gate of heaven.
                  </p>

                  <p className="text-indigo-800">
                    After this initial journey, the soul returns to witness its own funeral and burial before the
                    questioning begins.
                  </p>

                  <div className="mt-4">
                    <p className="text-sm text-indigo-600">
                      <span className="font-arabic text-lg ml-1">الروح</span> - Ar-Ruh (The Soul)
                    </p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-indigo-600 hover:bg-indigo-700">
                    Believer Experience <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {subStage === "believer-experience" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-green-800">The Believer's Soul Journey</h2>

                <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-lg shadow-inner">
                  <div className="prose prose-green max-w-none">
                    <p>
                      For the believer, death is described as a merciful transition. The Angel of Death approaches with
                      a gentle demeanor.
                    </p>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-green-700">The Extraction of the Soul</h3>
                      <p>
                        The soul is drawn out like a drop of water from a water skin - gently and with ease. The angels
                        wrap it in a shroud of fragrance and light.
                      </p>
                    </div>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-green-700">The Ascension</h3>
                      <p>
                        The angels carry the soul upward through the heavens. At each gate, the soul is welcomed and
                        allowed to pass. The gates of heaven are opened for it.
                      </p>
                    </div>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-green-700">The Return</h3>
                      <p>
                        The soul is then returned to earth to witness its funeral. It observes the washing of the body,
                        the shrouding, the funeral prayer, and the burial.
                      </p>
                    </div>

                    <blockquote className="bg-white/50 p-4 border-l-4 border-green-500 my-4">
                      <p className="italic text-green-800">
                        "Those whom the angels take in death, [being] good and pure; [the angels] will say, 'Peace be
                        upon you. Enter Paradise for what you used to do.'"
                      </p>
                      <footer className="text-sm text-green-700">Quran 16:32</footer>
                    </blockquote>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-indigo-600 hover:bg-indigo-700">
                    Disbeliever Experience <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {subStage === "disbeliever-experience" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-red-800">The Disbeliever's Soul Journey</h2>

                <div className="bg-gradient-to-br from-red-50 to-rose-100 p-6 rounded-lg shadow-inner">
                  <div className="prose prose-red max-w-none">
                    <p>
                      For the disbeliever, death is described as a severe and painful experience. The Angel of Death
                      approaches with a stern countenance.
                    </p>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-red-700">The Extraction of the Soul</h3>
                      <p>
                        The soul is drawn out harshly, like a thorny branch being pulled through wet wool. It is wrapped
                        in coarse cloth with an unpleasant odor.
                      </p>
                    </div>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-red-700">The Ascension</h3>
                      <p>
                        As the angels carry the soul upward, it is denied entry at each gate of heaven. The gates remain
                        closed, and the soul is cast down.
                      </p>
                    </div>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-red-700">The Return</h3>
                      <p>
                        The soul is then returned to earth to witness its funeral, but unlike the believer, it
                        experiences distress at seeing the proceedings and what awaits it.
                      </p>
                    </div>

                    <blockquote className="bg-white/50 p-4 border-l-4 border-red-500 my-4">
                      <p className="italic text-red-800">
                        "And if you could see when the angels take the souls of those who disbelieved... They are
                        striking their faces and their backs."
                      </p>
                      <footer className="text-sm text-red-700">Quran 8:50</footer>
                    </blockquote>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-indigo-600 hover:bg-indigo-700">
                    Explore Further <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {subStage === "exploration" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-indigo-900">Explore the Soul's Journey</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/80 p-4 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-indigo-700 mb-2">The Soul's Nature</h3>
                    <p className="text-indigo-800">
                      The soul (Ruh) is a divine creation whose true nature is known only to Allah. It continues to
                      exist after death and experiences consciousness in the afterlife.
                    </p>
                  </div>

                  <div className="bg-white/80 p-4 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-indigo-700 mb-2">The Witnessing</h3>
                    <p className="text-indigo-800">
                      The soul witnesses its own funeral proceedings and can hear the footsteps of those who attended as
                      they depart from the grave.
                    </p>
                  </div>

                  <div className="bg-white/80 p-4 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-indigo-700 mb-2">The Barrier</h3>
                    <p className="text-indigo-800">
                      After this journey, the soul enters Barzakh, the barrier or intermediate realm between this life
                      and the resurrection, where it awaits the Day of Judgment.
                    </p>
                  </div>

                  <div className="bg-white/80 p-4 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-indigo-700 mb-2">Communication</h3>
                    <p className="text-indigo-800">
                      The souls of the deceased can recognize and communicate with visitors to their graves, though the
                      living cannot perceive this.
                    </p>
                  </div>
                </div>

                <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200 mt-4">
                  <h3 className="text-lg font-semibold text-indigo-700 mb-2">Preparing for the Next Stage</h3>
                  <p className="text-indigo-800">
                    After the soul's journey, it will face questioning in the grave by the angels Munkar and Nakir. This
                    is the next critical phase of the afterlife journey.
                  </p>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-indigo-600 hover:bg-indigo-700">
                    Continue to Knowledge Check <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
