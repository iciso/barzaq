"use client"

import { useState } from "react"
import { ProgressStepper } from "./progress-stepper"
import { TypingAnimation } from "./typing-animation"
import { InfoTooltip } from "./info-tooltip"

interface SignsHourSplashScreenProps {
  onComplete: () => void
}

export function SignsHourSplashScreen({ onComplete }: SignsHourSplashScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const totalSteps = 6

  // Define steps for the progress stepper
  const steps = [
    { id: "introduction", label: "Introduction" },
    { id: "minor-signs", label: "Minor Signs" },
    { id: "major-signs", label: "Major Signs" },
    { id: "dajjal", label: "The Dajjal" },
    { id: "isa-return", label: "Return of Isa" },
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
            <h2 className="text-3xl font-bold text-purple-800 mb-4">Signs of the Hour</h2>
            <TypingAnimation text="Before the Day of Resurrection, Allah has decreed that certain signs will appear, signaling the approach of the Final Hour." />
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <p className="text-purple-800 font-arabic text-xl text-right mb-2">أَشْرَاطُ السَّاعَةِ</p>
              <p className="text-purple-700">
                "Ashraat as-Saa'ah" - The signs of the Hour are events that will occur before the Day of Judgment,
                indicating its nearness.
              </p>
            </div>
            <p>
              These signs are divided into two categories: Minor Signs (which may occur over an extended period) and
              Major Signs (which will occur in relatively quick succession).
            </p>
            <div className="bg-purple-100 p-4 rounded-lg border border-purple-300 mt-4">
              <p className="text-purple-800 font-semibold">Quranic References:</p>
              <p className="text-purple-700 italic">
                "Do they await except that the Hour should come upon them suddenly? But already there have come [some
                of] its indications."
              </p>
              <p className="text-purple-600 text-sm mt-1">- Surah Muhammad (47:18)</p>

              <p className="text-purple-700 italic mt-3">
                "Those who disbelieve say, 'The Hour will not come to us.' Say, 'Yes, by my Lord, it will surely come to
                you. [Allah is] the Knower of the unseen.' Not absent from Him is an atom's weight within the heavens or
                within the earth or [what is] smaller than that or greater, except that it is in a clear register."
              </p>
              <p className="text-purple-600 text-sm mt-1">- Surah Saba (34:3)</p>
            </div>
          </div>
        )
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">Minor Signs of the Hour</h2>
            <TypingAnimation text="Many minor signs have already appeared or are currently manifesting in our world." />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h3 className="font-bold text-purple-800 mb-2">Social Changes</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Widespread ignorance of religious knowledge</li>
                  <li>Increase in immoral behavior and indecency</li>
                  <li>Breaking of family ties</li>
                  <li>Widespread consumption of intoxicants</li>
                  <li>Disrespect toward parents and elders</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h3 className="font-bold text-purple-800 mb-2">Physical Changes</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Increase in earthquakes and natural disasters</li>
                  <li>Time will pass more quickly</li>
                  <li>Increase in wealth and construction</li>
                  <li>Tall buildings will be constructed by shepherds</li>
                  <li>Increase in killing and violence</li>
                </ul>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 mt-4">
              <h3 className="font-bold text-purple-800 mb-2">Hadith Evidence</h3>
              <p className="text-purple-700 mb-3">
                The Prophet Muhammad ﷺ said: "From among the signs of the Hour are: religious knowledge will be taken
                away; ignorance will prevail; drinking of alcoholic drinks will be common; and there will be a
                prevalence of open illegal sexual intercourse."
                <InfoTooltip content="Narrated by Anas ibn Malik in Sahih al-Bukhari (80)" />
              </p>

              <p className="text-purple-700 mb-3">
                The Prophet Muhammad ﷺ said: "The Hour will not be established until time passes quickly, earthquakes
                increase in frequency, tribulations appear, murder increases, and wealth becomes abundant among you."
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih al-Bukhari (7121)" />
              </p>

              <p className="text-purple-700">
                The Prophet Muhammad ﷺ said: "Among the signs of the Hour is that a man will pass by a grave and say, 'I
                wish I were in his place.'"
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih al-Bukhari (7115) and Muslim (157)" />
              </p>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">Major Signs of the Hour</h2>
            <TypingAnimation text="The major signs will occur in succession, like beads falling from a broken string." />

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <p className="text-purple-800 font-arabic text-xl text-right mb-2">العَلامَاتُ الكُبْرَى</p>
              <p className="text-purple-700 italic">"Al-'Alamaat al-Kubra" - The Major Signs</p>
            </div>

            <div className="bg-purple-100 p-4 rounded-lg border border-purple-300">
              <h3 className="font-bold text-purple-800 mb-2">The Ten Major Signs in Order</h3>
              <ol className="list-decimal pl-5 space-y-1">
                <li>The appearance of the Dajjal (Antichrist)</li>
                <li>The descent of Isa (Jesus) from heaven</li>
                <li>The appearance of Ya'juj and Ma'juj (Gog and Magog)</li>
                <li>The rising of the sun from the west</li>
                <li>The appearance of the Beast of the Earth</li>
                <li>The smoke</li>
                <li>Three major landslides (East, West, and Arabian Peninsula)</li>
                <li>A fire from Yemen that will gather people</li>
                <li>The destruction of the Ka'bah</li>
                <li>The Quran being taken up to heaven</li>
              </ol>
            </div>

            <p className="text-purple-700">
              The Prophet Muhammad ﷺ said: "The Hour will not be established until you see ten signs: the smoke; the
              Dajjal; the Beast; the sun rising from the west; the descent of Isa son of Maryam; Ya'juj and Ma'juj;
              three landslides - one in the east, one in the west, and one in the Arabian Peninsula; and a fire that
              will emerge from Yemen and drive people to their place of gathering."
              <InfoTooltip content="Narrated by Hudhaifah ibn Usaid al-Ghifari in Sahih Muslim (2901)" />
            </p>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 mt-4">
              <h3 className="font-bold text-purple-800 mb-2">The Sequence of Major Signs</h3>
              <p className="text-purple-700 mb-3">
                Imam Al-Qurtubi and other scholars mentioned that these major signs will occur in succession, one after
                another, like beads falling from a broken string.
              </p>
              <p className="text-purple-700">
                The Prophet Muhammad ﷺ said: "The signs will follow one another like beads on a string. When one sign
                passes, another follows."
                <InfoTooltip content="Mentioned in Tafsir Ibn Kathir and other classical works" />
              </p>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">The Dajjal (Antichrist)</h2>
            <TypingAnimation text="The Dajjal is the greatest tribulation that mankind will face before the Day of Judgment." />

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <p className="text-purple-800 font-arabic text-xl text-right mb-2">الدَّجَّال</p>
              <p className="text-purple-700">
                The word "Dajjal" comes from the Arabic word "dajala" which means "to deceive" or "to lie." He will
                claim divinity and attempt to mislead humanity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h3 className="font-bold text-purple-800 mb-2">Characteristics of the Dajjal</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>He will be a young man with curly hair</li>
                  <li>He will be blind in his right eye, which will be flat like a grape</li>
                  <li>The word "Kafir" (disbeliever) will be written between his eyes</li>
                  <li>He will have extraordinary powers given to him by Allah as a test</li>
                  <li>He will travel the earth quickly, except for Makkah and Madinah</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <h3 className="font-bold text-purple-800 mb-2">Protection from the Dajjal</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Seeking refuge with Allah from his tribulation in every prayer</li>
                  <li>Reciting the first ten verses of Surah Al-Kahf on Fridays</li>
                  <li>Living in Makkah or Madinah, as the Dajjal cannot enter these cities</li>
                  <li>Having strong faith and knowledge of authentic Islamic teachings</li>
                  <li>Memorizing and understanding specific verses that protect from his deception</li>
                </ul>
                <p className="text-purple-700 mt-3">
                  The Prophet Muhammad ﷺ said: "Whoever memorizes the first ten verses of Surah Al-Kahf will be
                  protected from the Dajjal."
                  <InfoTooltip content="Narrated by Abu Darda in Sahih Muslim (809)" />
                </p>
                <p className="text-purple-700 mt-2">
                  The Prophet Muhammad ﷺ taught us to recite this supplication in the final tashahhud of every prayer:
                  "Allahumma inni a'udhu bika min 'adhabi jahannam, wa min 'adhabi al-qabr, wa min fitnat il-mahya
                  wa'l-mamat, wa min sharri fitnat il-masih id-dajjal" (O Allah, I seek refuge with You from the
                  punishment of Hell, from the punishment of the grave, from the trials of life and death, and from the
                  evil of the trial of the Dajjal).
                  <InfoTooltip content="Narrated by Abu Hurairah in Sahih Muslim (588)" />
                </p>
              </div>
            </div>

            <p className="text-purple-700 mt-4">
              The Prophet Muhammad ﷺ said: "There has never been a prophet who did not warn his nation about the
              one-eyed liar (the Dajjal). He is one-eyed, and your Lord is not one-eyed. Between his eyes will be
              written 'Kafir' which every believer will be able to read, whether literate or illiterate."
              <InfoTooltip content="Narrated in Sahih al-Bukhari and Muslim" />
            </p>
          </div>
        )
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">The Return of Isa (Jesus)</h2>
            <TypingAnimation text="Prophet Isa (Jesus) will return to earth to defeat the Dajjal and establish justice." />

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <p className="text-purple-800 font-arabic text-xl text-right mb-2">نُزُولُ عِيسَى عَلَيْهِ السَّلَام</p>
              <p className="text-purple-700">
                "Nuzul Isa alayhis-salam" - The descent of Jesus, peace be upon him, is one of the major signs of the
                Hour.
              </p>
            </div>

            <div className="bg-purple-100 p-4 rounded-lg border border-purple-300 mt-4">
              <p className="text-purple-800 font-semibold">Quranic Reference:</p>
              <p className="text-purple-700 italic">
                "And there is none from the People of the Scripture but that he will surely believe in Jesus before his
                death. And on the Day of Resurrection he will be against them a witness."
              </p>
              <p className="text-purple-600 text-sm mt-1">- Surah An-Nisa (4:159)</p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 mt-4">
              <h3 className="font-bold text-purple-800 mb-2">Authentic Description of Isa's Return</h3>
              <p className="text-purple-700 mb-3">
                The Prophet Muhammad ﷺ described Isa (Jesus) upon his return: "He will descend at the white minaret in
                the eastern part of Damascus, wearing two garments lightly dyed with saffron, placing his hands on the
                wings of two Angels. When he lowers his head, beads of perspiration will fall from it, and when he
                raises it, beads like pearls will scatter from it."
                <InfoTooltip content="Narrated by An-Nawwas ibn Sam'an in Sahih Muslim (2937)" />
              </p>
              <p className="text-purple-700">
                The Prophet Muhammad ﷺ also said: "By Him in Whose Hands my soul is, the son of Maryam will soon descend
                among you as a just ruler. He will break the cross, kill the swine, and abolish the Jizyah tax. Money
                will be in abundance so that nobody will accept it (as charitable gifts)."
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih al-Bukhari (2476)" />
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 mt-4">
              <h3 className="font-bold text-purple-800 mb-2">The Mission of Isa (Jesus)</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>He will descend near the white minaret in eastern Damascus</li>
                <li>He will kill the Dajjal at the gate of Ludd (Lod) in Palestine</li>
                <li>He will break the cross and kill the swine</li>
                <li>He will abolish the Jizyah (tax on non-Muslims)</li>
                <li>He will establish justice and peace on earth</li>
                <li>Wealth will be abundant during his time</li>
                <li>He will perform Hajj and visit the Prophet's grave</li>
                <li>He will live for 40 years before passing away</li>
              </ul>
            </div>

            <p className="text-purple-700 mt-4">
              The Prophet Muhammad ﷺ said: "By Him in Whose Hands my soul is, the son of Maryam (Jesus) will shortly
              descend amongst you as a just ruler. He will break the cross, kill the swine, and abolish the Jizyah.
              Money will be in abundance so that nobody will accept it."
              <InfoTooltip content="Narrated in Sahih al-Bukhari" />
            </p>
          </div>
        )
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">Preparing for the Signs</h2>
            <TypingAnimation text="Knowledge of the signs should motivate us to prepare spiritually for the Day of Judgment." />

            <div className="bg-purple-100 p-4 rounded-lg border border-purple-300">
              <h3 className="font-bold text-purple-800 mb-2">How to Prepare</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Strengthen your faith and relationship with Allah</li>
                <li>Increase in good deeds and acts of worship</li>
                <li>Repent sincerely for past sins</li>
                <li>Acquire knowledge about the signs to recognize them</li>
                <li>Recite Surah Al-Kahf every Friday</li>
                <li>Make frequent du'a (supplication) for protection</li>
                <li>Live each day as if it could be your last</li>
              </ul>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 mt-4">
              <h3 className="font-bold text-purple-800 mb-2">The Prophet's Advice</h3>
              <p className="text-purple-700">
                The Prophet Muhammad ﷺ said: "Hasten to do good deeds before six things happen: the rising of the sun
                from the west, the smoke, the Dajjal, the Beast, the death of one of you, or the general turmoil (that
                will precede the end of the world)."
                <InfoTooltip content="Narrated in Sahih Muslim" />
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 mt-4">
              <h3 className="font-bold text-purple-800 mb-2">Final Reflection</h3>
              <p className="text-purple-700">
                The signs of the Hour are not meant to frighten us but to remind us of the temporary nature of this
                world and the importance of preparing for the Hereafter. By recognizing these signs, we can strengthen
                our faith and increase our good deeds before it's too late.
              </p>
              <p className="text-purple-700 mt-2">
                The Prophet Muhammad ﷺ said: "If the Final Hour comes while one of you has a palm seedling in his hand
                and he can plant it before the Hour comes, let him plant it."
                <InfoTooltip content="Narrated by Imam Ahmad" />
              </p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-100 rounded-xl shadow-xl p-6 md:p-8 max-w-4xl mx-auto">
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
                : "bg-purple-100 text-purple-800 hover:bg-purple-200"
            }`}
            disabled={currentStep === 0}
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
          >
            {currentStep === totalSteps - 1 ? "Continue to Iman Check" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}
