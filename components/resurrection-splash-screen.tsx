"use client"

import { useState } from "react"
import { ProgressStepper } from "./progress-stepper"
import { TypingAnimation } from "./typing-animation"
import { InfoTooltip } from "./info-tooltip"

interface ResurrectionSplashScreenProps {
  onComplete: () => void
}

export function ResurrectionSplashScreen({ onComplete }: ResurrectionSplashScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const totalSteps = 5

  // Define steps for the progress stepper
  const steps = [
    { id: "introduction", label: "Introduction" },
    { id: "trumpet", label: "The Trumpet" },
    { id: "resurrection", label: "Resurrection" },
    { id: "gathering", label: "The Gathering" },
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
            <h2 className="text-3xl font-bold text-amber-800 mb-4">Day of Resurrection</h2>
            <TypingAnimation text="The Day of Resurrection (Yawm al-Qiyamah) is when all souls will be resurrected in their physical bodies to face judgment." />
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <p className="text-amber-800 font-arabic text-xl text-right mb-2">يَوْمُ الْقِيَامَةِ</p>
              <p className="text-amber-700">
                "Yawm al-Qiyamah" literally means "The Day of Standing Up" - when all of humanity will stand before
                Allah for judgment.
              </p>
            </div>
            <p>
              This day will be unlike any other, lasting the equivalent of 50,000 worldly years. It is the day when the
              current universe will be destroyed and recreated, and all souls will be resurrected in their physical
              bodies.
            </p>
            <div className="bg-amber-100 p-4 rounded-lg border border-amber-300 mt-4">
              <p className="text-amber-800 font-semibold">Quranic References:</p>
              <p className="text-amber-700 italic">
                "The angels and the Spirit will ascend to Him during a Day the extent of which is fifty thousand years."
              </p>
              <p className="text-amber-600 text-sm mt-1">- Surah Al-Ma'arij (70:4)</p>

              <p className="text-amber-700 italic mt-3">
                "O mankind, fear your Lord. Indeed, the convulsion of the [final] Hour is a terrible thing. On the Day
                you see it every nursing mother will be distracted from that [child] she was nursing, and every pregnant
                woman will abort her pregnancy, and you will see the people [appearing] intoxicated while they are not
                intoxicated; but the punishment of Allah is severe."
              </p>
              <p className="text-amber-600 text-sm mt-1">- Surah Al-Hajj (22:1-2)</p>

              <p className="text-amber-700 italic mt-3">
                "And [by] the Day of Resurrection, He will surely gather you; that is the Day of Loss and Gain."
              </p>
              <p className="text-amber-600 text-sm mt-1">- Surah At-Taghabun (64:9)</p>
            </div>
          </div>
        )
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-amber-800 mb-4">The Blowing of the Trumpet</h2>
            <TypingAnimation text="The Day of Resurrection will begin with the blowing of the Trumpet by the angel Israfil." />

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <p className="text-amber-800 font-arabic text-xl text-right mb-2">النَّفْخُ فِي الصُّورِ</p>
              <p className="text-amber-700">
                "An-Nafkh fis-Sur" - The Blowing of the Trumpet will occur twice: the first blow will cause everything
                to perish, and the second blow will resurrect all souls.
              </p>
            </div>

            <div className="bg-amber-100 p-4 rounded-lg border border-amber-300 mt-4">
              <p className="text-amber-800 font-semibold">Quranic Reference:</p>
              <p className="text-amber-700 italic">
                "And the Horn will be blown, and whoever is in the heavens and whoever is on the earth will fall dead
                except whom Allah wills. Then it will be blown again, and at once they will be standing, looking on."
              </p>
              <p className="text-amber-600 text-sm mt-1">- Surah Az-Zumar (39:68)</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h3 className="font-bold text-amber-800 mb-2">The First Blow</h3>
                <p className="text-amber-700">
                  When the first blow is sounded, everything in the heavens and earth will perish except whom Allah
                  wills to spare. The universe as we know it will come to an end.
                </p>
                <p className="text-amber-700 mt-2">"Everything will perish save His Face." (Quran 28:88)</p>
                <p className="text-amber-700 mt-2">
                  The Prophet Muhammad ﷺ said: "Between the two blowings of the Trumpet there will be forty." The people
                  asked, "O Abu Hurairah! Forty days?" He said, "I cannot say." They asked, "Forty years?" He said, "I
                  cannot say." They asked, "Forty months?" He said, "I cannot say." Then the Prophet added, "Then Allah
                  will send water from the sky and they (the dead) will grow like vegetation grows."
                  <InfoTooltip content="Narrated by Abu Hurairah in Sahih al-Bukhari (4935)" />
                </p>
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h3 className="font-bold text-amber-800 mb-2">The Second Blow</h3>
                <p className="text-amber-700">
                  After a period of time known only to Allah, the second blow will sound, and all souls will be
                  resurrected in their physical bodies, standing and looking around in awe.
                </p>
                <p className="text-amber-700 mt-2">
                  "Then when the Trumpet is blown, there will be no more relationships between them that day, nor will
                  they ask about each other." (Quran 23:101)
                </p>
                <p className="text-amber-700 mt-2">
                  The Prophet Muhammad ﷺ said: "I will be the first one to raise my head after the second blowing of the
                  Trumpet, and I will see Moses holding the Throne, and I will not know whether he got up before me or
                  he was exempted because of his shock at Mount Sinai."
                  <InfoTooltip content="Narrated by Abu Sa'id Al-Khudri in Sahih al-Bukhari (2412)" />
                </p>
              </div>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-amber-800 mb-4">The Resurrection of Bodies</h2>
            <TypingAnimation text="After the second blow of the Trumpet, all souls will be reunited with their bodies, rising from their graves." />

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <p className="text-amber-800 font-arabic text-xl text-right mb-2">البَعْث</p>
              <p className="text-amber-700">
                "Al-Ba'th" - The Resurrection will occur when Allah commands all souls to return to their reconstructed
                bodies, regardless of how long they have been dead or how their bodies were dispersed.
              </p>
            </div>

            <div className="bg-amber-100 p-4 rounded-lg border border-amber-300 mt-4">
              <h3 className="font-bold text-amber-800 mb-2">How Will Resurrection Occur?</h3>
              <p className="text-amber-700 mb-3">
                The Prophet Muhammad ﷺ said: "All of the son of Adam will disintegrate except for the tailbone (coccyx);
                from it he will be created on the Day of Resurrection."
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih al-Bukhari (4935) and Muslim (2955)" />
              </p>
              <p className="text-amber-700 mb-3">
                The Prophet Muhammad ﷺ also said: "Allah will send down rain from the sky and then the dead bodies will
                grow like vegetation grows. There is nothing of the human body that does not decay except one bone; that
                is the little bone at the end of the coccyx, from which the human body will be recreated on the Day of
                Resurrection."
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih al-Bukhari (4814)" />
              </p>
              <p className="text-amber-700">
                "Man will be resurrected in the same state in which he died." The Prophet Muhammad ﷺ said: "People will
                be gathered on the Day of Resurrection barefoot, naked, and uncircumcised." Aisha asked, "O Messenger of
                Allah, will men and women look at each other?" He replied, "The matter will be too serious for them to
                look at each other."
                <InfoTooltip content="Narrated by Aisha in Sahih al-Bukhari (6527) and Muslim (2859)" />
              </p>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200 mt-4">
              <h3 className="font-bold text-amber-800 mb-2">Physical State After Resurrection</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>People will be resurrected barefoot, naked, and uncircumcised</li>
                <li>They will be 33 years of age in perfect physical form</li>
                <li>The believers will be resurrected with bright, shining faces</li>
                <li>The disbelievers will be resurrected with darkened faces</li>
                <li>Some will be resurrected in the form of animals based on their character in life</li>
              </ul>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-amber-800 mb-4">The Great Gathering</h2>
            <TypingAnimation text="After resurrection, all of humanity will be gathered on a vast plain for judgment." />

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <p className="text-amber-800 font-arabic text-xl text-right mb-2">الحَشْر</p>
              <p className="text-amber-700">
                "Al-Hashr" - The Gathering will bring together all of humanity from the first to the last on a vast,
                level plain.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h3 className="font-bold text-amber-800 mb-2">The Plain of Gathering</h3>
                <p className="text-amber-700 mb-3">
                  The Prophet Muhammad ﷺ said: "The people will be gathered on the Day of Resurrection on a white plain
                  with a reddish tinge, like pure loaf of bread (made of pure fine flour), with no landmarks set up for
                  anyone."
                  <InfoTooltip content="Narrated by Sahl bin Sa'd in Sahih al-Bukhari (6521) and Muslim (2790)" />
                </p>
                <p className="text-amber-700 mb-3">
                  The Prophet Muhammad ﷺ said: "The sun will be brought near to the people on the Day of Resurrection
                  until it is only a mile away. People will sweat according to their deeds. For some, the sweat will
                  reach their ankles; for others, it will reach their knees; for others, it will reach their waists; and
                  some will be bridled with sweat (up to their mouths)." The Prophet ﷺ pointed to his mouth with his
                  hand.
                  <InfoTooltip content="Narrated by Al-Miqdad ibn Al-Aswad in Sahih Muslim (2864)" />
                </p>
                <p className="text-amber-700">
                  The Prophet Muhammad ﷺ said: "Allah will fold the heavens on the Day of Resurrection and then He will
                  take them in His right hand and say, 'I am the King; where are the tyrants? Where are the arrogant?'
                  Then He will fold the earth and take it in His left hand and say, 'I am the King; where are the
                  tyrants? Where are the arrogant?'"
                  <InfoTooltip content="Narrated by Abdullah ibn Umar in Sahih al-Bukhari (7382) and Muslim (2787)" />
                </p>
              </div>
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h3 className="font-bold text-amber-800 mb-2">States of People</h3>
                <p className="text-amber-700">People will be gathered in different states:</p>
                <ul className="list-disc pl-5 space-y-1 mt-2">
                  <li>Some will be under the shade of Allah's Throne</li>
                  <li>Some will be protected from the heat</li>
                  <li>Some will be in extreme distress and fear</li>
                  <li>Some will be gathered riding, some walking, some dragged on their faces</li>
                  <li>People will be gathered with those they followed in life</li>
                </ul>
              </div>
            </div>

            <div className="bg-amber-100 p-4 rounded-lg border border-amber-300 mt-4">
              <p className="text-amber-800 font-semibold">Quranic Reference:</p>
              <p className="text-amber-700 italic">
                "The Day We will gather the righteous to the Most Merciful as a delegation, And will drive the criminals
                to Hell in thirst."
              </p>
              <p className="text-amber-600 text-sm mt-1">- Surah Maryam (19:85-86)</p>
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-amber-800 mb-4">Preparing for Resurrection</h2>
            <TypingAnimation text="Belief in resurrection should motivate us to prepare for this inevitable day." />

            <div className="bg-amber-100 p-4 rounded-lg border border-amber-300">
              <h3 className="font-bold text-amber-800 mb-2">How to Prepare</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Strengthen your belief in the resurrection and the Hereafter</li>
                <li>Perform regular acts of worship with sincerity</li>
                <li>Increase in good deeds that will benefit you on that Day</li>
                <li>Avoid sins and repent sincerely for past transgressions</li>
                <li>Remember death often and prepare for it</li>
                <li>Live modestly and avoid excessive attachment to worldly pleasures</li>
                <li>Treat others with kindness and justice</li>
              </ul>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200 mt-4">
              <h3 className="font-bold text-amber-800 mb-2">Deeds That Will Provide Shade</h3>
              <p className="text-amber-700">
                The Prophet Muhammad ﷺ mentioned seven categories of people who will be shaded under Allah's Throne on
                the Day of Resurrection:
              </p>
              <ol className="list-decimal pl-5 space-y-1 mt-2">
                <li>A just ruler</li>
                <li>A youth who grew up in the worship of Allah</li>
                <li>A person whose heart is attached to the mosque</li>
                <li>Two people who love each other for Allah's sake</li>
                <li>A man who is tempted by a beautiful woman but refuses, saying 'I fear Allah'</li>
                <li>
                  A person who gives charity so secretly that their left hand does not know what their right hand gives
                </li>
                <li>A person who remembers Allah in private and their eyes overflow with tears</li>
              </ol>
              <InfoTooltip content="Narrated in Sahih al-Bukhari and Muslim" />
            </div>

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200 mt-4">
              <h3 className="font-bold text-amber-800 mb-2">Final Reflection</h3>
              <p className="text-amber-700">
                The Day of Resurrection is a reality that every soul will face. Our belief in this day should not merely
                be theoretical but should transform our actions and priorities in this worldly life.
              </p>
              <p className="text-amber-700 mt-2">
                The Prophet Muhammad ﷺ said: "Be in this world as if you were a stranger or a traveler." This reminds us
                that this world is temporary, and our true destination is the Hereafter.
                <InfoTooltip content="Narrated in Sahih al-Bukhari" />
              </p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl shadow-xl p-6 md:p-8 max-w-4xl mx-auto">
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
                : "bg-amber-100 text-amber-800 hover:bg-amber-200"
            }`}
            disabled={currentStep === 0}
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-colors"
          >
            {currentStep === totalSteps - 1 ? "Continue to Iman Check" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}
