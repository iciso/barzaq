"use client"

import { useState } from "react"
import { ProgressStepper } from "./progress-stepper"
import { TypingAnimation } from "./typing-animation"
import { InfoTooltip } from "./info-tooltip"

interface BarzaqLifeSplashScreenProps {
  onComplete: () => void
}

export function BarzaqLifeSplashScreen({ onComplete }: BarzaqLifeSplashScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const totalSteps = 6

  // Define steps for the progress stepper
  const steps = [
    { id: "introduction", label: "Introduction" },
    { id: "nature", label: "Nature of Barzakh" },
    { id: "believer", label: "Believer Experience" },
    { id: "disbeliever", label: "Disbeliever Experience" },
    { id: "special-cases", label: "Special Cases" },
    { id: "preparation", label: "Preparation" },
  ]

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const renderContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-teal-800 mb-4">Life in Barzakh</h2>
            <TypingAnimation text="After the questioning, the soul enters the intermediate realm known as Barzakh - the period between death and resurrection." />
            <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
              <p className="text-teal-800 font-arabic text-xl text-right mb-2">البرزخ</p>
              <p className="text-teal-700">
                The word "Barzakh" literally means "barrier" or "partition" - it is the barrier between the worldly life
                and the Hereafter.
              </p>
            </div>
            <p>
              In this realm, souls exist in a state different from both worldly life and the afterlife. It is a waiting
              period until the Day of Judgment, where souls experience a preview of their ultimate destination.
            </p>
            <div className="bg-teal-100 p-4 rounded-lg border border-teal-300 mt-4">
              <p className="text-teal-800 font-semibold">Quranic Reference:</p>
              <p className="text-teal-700 italic">
                "And behind them is a barrier (barzakh) until the Day they are resurrected."
              </p>
              <p className="text-teal-600 text-sm mt-1">- Surah Al-Mu'minun (23:100)</p>
            </div>
          </div>
        )
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-teal-800 mb-4">The Nature of Barzakh</h2>
            <TypingAnimation text="Barzakh is not a physical place as we understand in this world, but a realm with its own unique nature and laws." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                <h3 className="font-bold text-teal-800 mb-2">Time</h3>
                <p>
                  Time in Barzakh does not flow as it does in the worldly life. What may seem like moments could be
                  years in worldly time, and the entire period from death until resurrection may feel brief.
                </p>
              </div>
              <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                <h3 className="font-bold text-teal-800 mb-2">Consciousness</h3>
                <p>
                  Souls remain conscious and aware, able to perceive and experience their surroundings in Barzakh. They
                  can feel comfort or punishment.
                </p>
              </div>
            </div>
            <div className="bg-teal-50 p-4 rounded-lg border border-teal-200 mt-4">
              <h3 className="font-bold text-teal-800 mb-2">Connection to the Living</h3>
              <p>
                The deceased can hear and are aware of certain events in the world of the living. The Prophet Muhammad ﷺ
                described that the deceased can hear the footsteps of those who attend their funeral as they walk away.
                <InfoTooltip content="Narrated in Sahih al-Bukhari" />
              </p>
              <p className="mt-2">
                They are also aware of those who visit their graves and make du'a (supplication) for them, which can
                bring them comfort.
              </p>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-teal-800 mb-4">Experience for the Believer</h2>
            <TypingAnimation text="For the righteous believer, Barzakh is a place of comfort and peace - a preview of the delights of Paradise." />
            <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
              <p className="text-teal-800 font-arabic text-xl text-right mb-2">رَوْضَةٌ مِنْ رِيَاضِ الْجَنَّةِ</p>
              <p className="text-teal-700 italic">"A garden from the gardens of Paradise"</p>
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li>The grave is expanded as far as the eye can see, filled with light and comfort</li>
              <li>The believer is shown their place in Paradise each morning and evening</li>
              <li>They experience joy, comfort, and pleasant fragrances</li>
              <li>They sleep peacefully, like the sleep of a newlywed</li>
              <li>They are visited by their righteous deeds in beautiful forms that keep them company</li>
            </ul>
            <div className="bg-teal-100 p-4 rounded-lg border border-teal-300 mt-4">
              <p className="text-teal-800">
                The Prophet Muhammad ﷺ said: "When a believer dies, the angels of mercy come to him with white silk and
                say: 'Come out, O good soul, to the pleasure and mercy of Allah and to a Lord Who is not angry.' So it
                comes out like the best fragrance of musk."
                <InfoTooltip content="Narrated by Ibn Majah" />
              </p>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-teal-800 mb-4">Experience for the Disbeliever</h2>
            <TypingAnimation text="For the disbeliever and wrongdoer, Barzakh becomes a place of torment - a preview of the punishment of Hellfire." />
            <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
              <p className="text-teal-800 font-arabic text-xl text-right mb-2">حُفْرَةٌ مِنْ حُفَرِ النَّارِ</p>
              <p className="text-teal-700 italic">"A pit from the pits of Hellfire"</p>
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li>The grave constricts, squeezing them painfully until their ribs interlock</li>
              <li>They are shown their place in Hellfire each morning and evening</li>
              <li>They experience intense heat, foul odors, and constant distress</li>
              <li>They are punished according to their sins until the Day of Resurrection</li>
              <li>They are visited by their evil deeds in ugly, frightening forms</li>
            </ul>
            <div className="bg-teal-100 p-4 rounded-lg border border-teal-300 mt-4">
              <p className="text-teal-800">
                The Prophet Muhammad ﷺ said: "When a disbeliever dies, angels of punishment come to him with sackcloth
                and say: 'Come out, O evil soul, to the wrath and anger of Allah.' So it comes out with a foul stench
                like the worst stench of a corpse."
                <InfoTooltip content="Narrated by Ibn Majah" />
              </p>
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-teal-800 mb-4">Special Cases in Barzakh</h2>
            <TypingAnimation text="There are special categories of people whose experience in Barzakh differs from the norm." />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                <h3 className="font-bold text-teal-800 mb-2">Martyrs (Shuhada)</h3>
                <p>
                  Those who die in the cause of Allah are not dead but alive with their Lord, receiving provision. They
                  do not experience the trial of the grave and instead reside in the crops of green birds in Paradise.
                </p>
                <p className="text-teal-600 text-sm mt-1">
                  "And do not say about those who are killed in the way of Allah, 'They are dead.' Rather, they are
                  alive, but you perceive it not." (Quran 2:154)
                </p>
              </div>
              <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                <h3 className="font-bold text-teal-800 mb-2">Prophets</h3>
                <p>
                  Prophets are alive in their graves, praying to Allah. The Prophet Muhammad ﷺ mentioned that he saw
                  Moses standing in prayer in his grave during the Night Journey (Isra and Mi'raj).
                </p>
              </div>
            </div>

            <div className="bg-teal-50 p-4 rounded-lg border border-teal-200 mt-4">
              <h3 className="font-bold text-teal-800 mb-2">Those Protected from the Trial</h3>
              <p>Certain people are protected from the trial of the grave, including:</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Those who die on Friday (Jumu'ah)</li>
                <li>Those who die from stomach illness</li>
                <li>Those who regularly recite Surah Al-Mulk</li>
                <li>Those who die while defending their property</li>
                <li>Those who die during childbirth</li>
              </ul>
            </div>
          </div>
        )
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-teal-800 mb-4">Preparing for Barzakh</h2>
            <TypingAnimation text="Our actions in this world directly impact our experience in Barzakh. The grave is either a garden of Paradise or a pit of Hellfire." />

            <div className="bg-teal-100 p-4 rounded-lg border border-teal-300">
              <h3 className="font-bold text-teal-800 mb-2">Deeds That Benefit in Barzakh</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Sincere faith (Iman) and righteous actions</li>
                <li>Regular prayer, fasting, charity, and remembrance of Allah</li>
                <li>Knowledge that benefits others</li>
                <li>Ongoing charity (Sadaqah Jariyah)</li>
                <li>Building mosques or digging wells</li>
                <li>Righteous children who pray for their parents</li>
                <li>Leaving behind beneficial knowledge or a copy of the Quran</li>
              </ul>
            </div>

            <div className="bg-teal-50 p-4 rounded-lg border border-teal-200 mt-4">
              <h3 className="font-bold text-teal-800 mb-2">Du'a for the Deceased</h3>
              <p className="text-teal-800 font-arabic text-xl text-right mb-2">اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ</p>
              <p className="text-teal-700 italic">
                "O Allah, forgive him, have mercy on him, give him strength, and pardon him."
              </p>
              <p className="mt-2">
                The prayers and supplications of the living can bring comfort to the deceased in Barzakh. Visiting
                graves and making du'a for the deceased is a recommended practice in Islam.
              </p>
            </div>

            <p className="text-center text-teal-800 font-semibold mt-4">
              "The grave is the first stage of the Hereafter. If one is saved from it, what comes after is easier. If
              one is not saved from it, what comes after is harder."
              <InfoTooltip content="Narrated by At-Tirmidhi" />
            </p>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="bg-gradient-to-br from-teal-50 to-emerald-100 rounded-xl shadow-xl p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <ProgressStepper steps={steps} currentStep={currentStep} />
      </div>

      <div className="min-h-[400px] flex flex-col">
        <div className="flex-1">{renderContent()}</div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              currentStep === 0
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-teal-100 text-teal-800 hover:bg-teal-200"
            }`}
            disabled={currentStep === 0}
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
          >
            {currentStep === totalSteps - 1 ? "Continue to Iman Check" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}
