"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronRight, Info, Users, HelpCircle, Book } from "lucide-react"
import { ProgressStepper } from "./progress-stepper"
import { InfoTooltip } from "./info-tooltip"

// Define the substages for better organization
type SubStage = "introduction" | "angels" | "questions" | "outcomes" | "exploration" | "complete"

interface QuestioningSplashScreenProps {
  onComplete: () => void
}

export function QuestioningSplashScreen({ onComplete }: QuestioningSplashScreenProps) {
  const [subStage, setSubStage] = useState<SubStage>("introduction")
  const [showTooltip, setShowTooltip] = useState(false)

  // Define steps for the progress stepper
  const steps = [
    { id: "introduction", label: "Introduction" },
    { id: "angels", label: "The Angels" },
    { id: "questions", label: "The Questions" },
    { id: "outcomes", label: "Outcomes" },
    { id: "exploration", label: "Exploration" },
  ]

  // Get the current step index for the progress stepper
  const currentStepIndex = steps.findIndex((step) => step.id === subStage)

  // Handle advancing to the next substage
  const handleNext = () => {
    if (subStage === "introduction") {
      setSubStage("angels")
    } else if (subStage === "angels") {
      setSubStage("questions")
    } else if (subStage === "questions") {
      setSubStage("outcomes")
    } else if (subStage === "outcomes") {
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
        <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-none shadow-lg overflow-hidden">
          <CardContent className="p-6">
            {/* Progress Stepper */}
            <div className="mb-6">
              <ProgressStepper steps={steps} currentStep={currentStepIndex} />
            </div>

            {subStage === "introduction" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-amber-900">Questioning in the Grave</h2>
                  <InfoTooltip
                    content="After burial, the deceased is questioned by two angels about their faith and beliefs."
                    open={showTooltip}
                    onOpenChange={setShowTooltip}
                  >
                    <Button variant="ghost" size="icon" onClick={() => setShowTooltip(!showTooltip)}>
                      <Info className="h-5 w-5 text-amber-600" />
                    </Button>
                  </InfoTooltip>
                </div>

                <div className="prose prose-amber max-w-none">
                  <p className="text-amber-800">
                    After burial, when the deceased's family and friends have departed, two angels visit the grave to
                    question the deceased about their faith. This is known as the questioning of the grave.
                  </p>

                  <blockquote className="bg-white/50 p-4 border-l-4 border-amber-500 my-4">
                    <p className="italic text-amber-900">
                      "Allah keeps firm those who believe, with the firm word, in worldly life and in the Hereafter."
                    </p>
                    <footer className="text-sm text-amber-700">Quran 14:27</footer>
                  </blockquote>

                  <p className="text-amber-800">
                    The questioning is a critical moment in the afterlife journey. The answers given determine whether
                    the grave becomes a garden from Paradise or a pit from Hellfire for the deceased until the Day of
                    Resurrection.
                  </p>

                  <div className="mt-4">
                    <p className="text-sm text-amber-600">
                      <span className="font-arabic text-lg ml-1">سؤال القبر</span> - Su'al al-Qabr (Questioning of the
                      Grave)
                    </p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-amber-600 hover:bg-amber-700">
                    The Angels <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {subStage === "angels" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-amber-800">The Angels: Munkar and Nakir</h2>

                <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg shadow-inner">
                  <div className="prose prose-amber max-w-none">
                    <div className="flex items-center justify-center mb-6">
                      <Users className="h-16 w-16 text-amber-600" />
                    </div>

                    <p>
                      The questioning is conducted by two angels known as Munkar and Nakir. They are described as having
                      blue-black complexions and penetrating eyes.
                    </p>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-amber-700">Appearance</h3>
                      <p>
                        The angels appear in an awe-inspiring form. They sit the deceased up in the grave and begin
                        their questioning. Their voices are like thunder and their eyes like flashing lightning.
                      </p>
                    </div>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-amber-700">Purpose</h3>
                      <p>
                        Their purpose is to test the deceased's faith and conviction. The questions they ask are
                        fundamental to Islamic belief, designed to determine the person's true faith.
                      </p>
                    </div>

                    <blockquote className="bg-white/50 p-4 border-l-4 border-amber-500 my-4">
                      <p className="italic text-amber-800">
                        "When a person is laid in his grave and his companions return and he even hears their footsteps,
                        two angels come to him and make him sit and ask him: What did you use to say about this man,
                        Muhammad?"
                      </p>
                      <footer className="text-sm text-amber-700">Sahih al-Bukhari</footer>
                    </blockquote>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-amber-600 hover:bg-amber-700">
                    The Questions <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {subStage === "questions" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-amber-800">The Three Questions</h2>

                <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg shadow-inner">
                  <div className="prose prose-amber max-w-none">
                    <div className="flex items-center justify-center mb-6">
                      <HelpCircle className="h-16 w-16 text-amber-600" />
                    </div>

                    <p>
                      The angels ask three fundamental questions that test the core of a person's faith. These questions
                      address the most essential aspects of Islamic belief.
                    </p>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-amber-700">Question 1: Who is your Lord?</h3>
                      <p>
                        The first question tests the person's belief in Allah as the one true God. The believer answers
                        confidently: "My Lord is Allah."
                      </p>
                    </div>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-amber-700">Question 2: What is your religion?</h3>
                      <p>
                        The second question examines the person's commitment to Islam. The believer responds: "My
                        religion is Islam."
                      </p>
                    </div>

                    <div className="my-4 bg-white/70 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-amber-700">
                        Question 3: Who is this man who was sent among you?
                      </h3>
                      <p>
                        The third question tests the person's recognition of Muhammad (PBUH) as Allah's messenger. The
                        believer answers: "He is the Messenger of Allah."
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-amber-600 hover:bg-amber-700">
                    The Outcomes <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {subStage === "outcomes" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-amber-800">Outcomes of the Questioning</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg shadow-inner">
                    <h3 className="text-lg font-semibold text-green-700 mb-4">For the Believer</h3>
                    <div className="prose prose-green max-w-none">
                      <p>
                        The believer answers the questions correctly and confidently. Allah strengthens them with the
                        firm word, as mentioned in the Quran.
                      </p>
                      <ul>
                        <li>A voice calls out: "My servant has spoken the truth."</li>
                        <li>A window to Paradise is opened, showing their place there.</li>
                        <li>The grave is expanded as far as the eye can see.</li>
                        <li>The grave becomes filled with light and pleasant fragrances.</li>
                        <li>The deceased rests in comfort until the Day of Resurrection.</li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg shadow-inner">
                    <h3 className="text-lg font-semibold text-red-700 mb-4">For the Disbeliever</h3>
                    <div className="prose prose-red max-w-none">
                      <p>
                        The disbeliever or hypocrite is unable to answer correctly. They may say: "Ah, ah, I don't know.
                        I heard people saying something so I said it too."
                      </p>
                      <ul>
                        <li>A voice calls out: "My servant has lied."</li>
                        <li>A window to Hellfire is opened, exposing them to its heat.</li>
                        <li>The grave is constricted until their ribs cross over each other.</li>
                        <li>They are struck with iron hammers, causing immense suffering.</li>
                        <li>This punishment continues until the Day of Resurrection.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-amber-600 hover:bg-amber-700">
                    Explore Further <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {subStage === "exploration" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-amber-900">Explore the Questioning</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/80 p-4 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-amber-700 mb-2">Divine Mercy</h3>
                    <p className="text-amber-800">
                      Allah does not leave the believer alone in this critical moment. The Quran mentions that Allah
                      strengthens the believers with the firm word, enabling them to answer correctly.
                    </p>
                  </div>

                  <div className="bg-white/80 p-4 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-amber-700 mb-2">Preparation in Life</h3>
                    <p className="text-amber-800">
                      The best preparation for the questioning is to live a life of faith and righteousness. Regular
                      prayer, recitation of Quran, and remembrance of Allah help strengthen one's faith.
                    </p>
                  </div>

                  <div className="bg-white/80 p-4 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-amber-700 mb-2">Seeking Refuge</h3>
                    <p className="text-amber-800">
                      The Prophet Muhammad (PBUH) taught his companions to seek refuge with Allah from the punishment of
                      the grave. This supplication is often recited in prayers.
                    </p>
                  </div>

                  <div className="bg-white/80 p-4 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-amber-700 mb-2">
                      <Book className="h-4 w-4 inline-block mr-1" />
                      Scholarly Perspectives
                    </h3>
                    <p className="text-amber-800">
                      Islamic scholars emphasize that the questioning is a reality that every person will face. The
                      physical body experiences this questioning in a manner appropriate to its state after death.
                    </p>
                  </div>
                </div>

                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200 mt-4">
                  <h3 className="text-lg font-semibold text-amber-700 mb-2">Preparing for the Next Stage</h3>
                  <p className="text-amber-800">
                    After the questioning, the soul enters the state of Barzakh, the intermediate realm between death
                    and resurrection. This is where the soul will remain until the Day of Judgment.
                  </p>
                </div>

                <div className="flex justify-end">
                  <Button onClick={handleNext} className="bg-amber-600 hover:bg-amber-700">
                    Continue to Iman Check <ChevronRight className="ml-2 h-4 w-4" />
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
