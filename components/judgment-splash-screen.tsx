"use client"

import { useState } from "react"
import { ProgressStepper } from "./progress-stepper"
import { TypingAnimation } from "./typing-animation"
import { InfoTooltip } from "./info-tooltip"

interface JudgmentSplashScreenProps {
  onComplete: () => void
}

export function JudgmentSplashScreen({ onComplete }: JudgmentSplashScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const totalSteps = 6

  // Define steps for the progress stepper
  const steps = [
    { id: "introduction", label: "Introduction" },
    { id: "records", label: "Book of Deeds" },
    { id: "scales", label: "The Scales" },
    { id: "intercession", label: "Intercession" },
    { id: "sirat", label: "The Sirat" },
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
            <h2 className="text-3xl font-bold text-blue-800 mb-4">The Judgment</h2>
            <TypingAnimation text="After resurrection and gathering, every soul will face divine judgment for their worldly deeds." />
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-blue-800 font-arabic text-xl text-right mb-2">الحِسَاب</p>
              <p className="text-blue-700">
                "Al-Hisab" - The Reckoning is when each person will be held accountable for every action, word, and
                intention during their worldly life.
              </p>
            </div>
            <p>
              The judgment will be comprehensive and absolutely just. Nothing will be overlooked, from the smallest good
              deed to the greatest sin. Allah's justice will be perfect, and no soul will be wronged in the slightest.
            </p>
            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300 mt-4">
              <p className="text-blue-800 font-semibold">Quranic References:</p>
              <p className="text-blue-700 italic">
                "And We place the scales of justice for the Day of Resurrection, so no soul will be treated unjustly at
                all. And if there is [even] the weight of a mustard seed, We will bring it forth. And sufficient are We
                as accountant."
              </p>
              <p className="text-blue-600 text-sm mt-1">- Surah Al-Anbiya (21:47)</p>

              <p className="text-blue-700 italic mt-3">
                "Then as for one whose scales are heavy [with good deeds], He will be in a pleasant life. But as for one
                whose scales are light, His refuge will be an abyss. And what can make you know what that is? It is a
                Fire, intensely hot."
              </p>
              <p className="text-blue-600 text-sm mt-1">- Surah Al-Qari'ah (101:6-11)</p>

              <p className="text-blue-700 italic mt-3">
                "That Day, people will proceed in scattered groups to be shown their deeds. So whoever does an atom's
                weight of good will see it, and whoever does an atom's weight of evil will see it."
              </p>
              <p className="text-blue-600 text-sm mt-1">- Surah Az-Zalzalah (99:6-8)</p>
            </div>
          </div>
        )
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">The Book of Deeds</h2>
            <TypingAnimation text="Each person will receive a record of all their actions performed during their worldly life." />

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-blue-800 font-arabic text-xl text-right mb-2">كِتَاب الأَعْمَال</p>
              <p className="text-blue-700">
                "Kitab al-A'mal" - The Book of Deeds contains a complete record of everything a person did, said, or
                intended throughout their life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-800 mb-2">Receiving the Book in the Right Hand</h3>
                <p className="text-blue-700">
                  Those who receive their book in their right hand will be among the successful. They will be happy and
                  call out to others to read their record.
                </p>
                <p className="text-blue-700 mt-2 italic">
                  "Then as for he who is given his record in his right hand, he will say, 'Here, read my record! Indeed,
                  I was certain that I would be meeting my account.'" (Quran 69:19-20)
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-800 mb-2">Receiving the Book in the Left Hand</h3>
                <p className="text-blue-700">
                  Those who receive their book in their left hand or behind their back will be among the losers. They
                  will wish they had never been given their record.
                </p>
                <p className="text-blue-700 mt-2 italic">
                  "But as for he who is given his record in his left hand, he will say, 'Oh, I wish I had not been given
                  my record...'" (Quran 69:25)
                </p>
              </div>
            </div>

            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300 mt-4">
              <h3 className="font-bold text-blue-800 mb-2">Contents of the Book</h3>
              <p className="text-blue-700 mb-3">
                The Prophet Muhammad ﷺ said: "The son of Adam will not be dismissed from before his Lord on the Day of
                Resurrection until he has been questioned about five things: his life and how he spent it, his youth and
                how he used it, his wealth and how he earned it and spent it, and how he acted upon what he acquired of
                knowledge."
                <InfoTooltip content="Narrated by Abu Barzah al-Aslami in Sunan at-Tirmidhi (2417), classified as authentic" />
              </p>

              <p className="text-blue-700 mb-3">
                Allah says in the Quran: "And the record [of deeds] will be placed [open], and you will see the
                criminals fearful of what is within it, and they will say, 'Oh, woe to us! What is this book that leaves
                nothing small or great except that it has enumerated it?' And they will find what they did present
                [before them]. And your Lord does injustice to no one."
                <InfoTooltip content="Surah Al-Kahf (18:49)" />
              </p>

              <p className="text-blue-700">
                The Prophet Muhammad ﷺ said: "Allah will meet a man from my ummah before all of creation and will spread
                out ninety-nine scrolls for him, each scroll extending as far as the eye can see. Then He will say, 'Do
                you deny any of this? Have my recording scribes wronged you?' He will say, 'No, O Lord.' Allah will say,
                'Do you have any excuse?' He will say, 'No, O Lord.' Allah will say, 'On the contrary, you have a good
                deed with Us, and no injustice will be done to you today.' A card will be brought out, on which is
                written 'Ash-hadu an laa ilaaha ill-Allah wa anna Muhammadan 'abduhu wa rasooluhu (I bear witness that
                none has the right to be worshipped but Allah, and that Muhammad is His slave and Messenger).' Allah
                will say, 'Bring your scales.' He will say, 'O Lord, what is this card compared with these scrolls?'
                Allah will say, 'You will not be wronged.' Then the scrolls will be put in one side of the Scale and the
                card in the other, and the scrolls will be outweighed by the card."
                <InfoTooltip content="Narrated by Abdullah ibn Amr in Sunan at-Tirmidhi (2639), classified as authentic" />
              </p>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">The Scales of Justice</h2>
            <TypingAnimation text="The deeds of every person will be weighed on the Scales (Al-Mizan) to determine their fate." />

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-blue-800 font-arabic text-xl text-right mb-2">المِيزَان</p>
              <p className="text-blue-700">
                "Al-Mizan" - The Scales are a real, physical balance that will weigh the good and bad deeds of each
                person.
              </p>
            </div>

            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300 mt-4">
              <p className="text-blue-800 font-semibold">Quranic Reference:</p>
              <p className="text-blue-700 italic">
                "And the weighing [of deeds] that Day will be the truth. So those whose scales are heavy - it is they
                who will be the successful. And those whose scales are light - they are the ones who will lose
                themselves for what injustice they were doing toward Our verses."
              </p>
              <p className="text-blue-600 text-sm mt-1">- Surah Al-A'raf (7:8-9)</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-4">
              <h3 className="font-bold text-blue-800 mb-2">What Makes Deeds Heavy on the Scales?</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Sincerity (doing deeds solely for Allah's pleasure)</li>
                <li>Following the Sunnah of the Prophet Muhammad ﷺ</li>
                <li>Good character and treatment of others</li>
                <li>Remembrance of Allah (dhikr)</li>
                <li>Recitation of the Quran and acting upon it</li>
                <li>Charity given with pure intentions</li>
              </ul>
              <p className="text-blue-700 mt-3">
                The Prophet Muhammad ﷺ said: "Two words are light on the tongue, heavy on the scales, and beloved to the
                Most Merciful: 'Subhan Allah wa bihamdihi, Subhan Allah al-Adheem' (Glory and praise be to Allah, Glory
                be to Allah the Magnificent)."
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih al-Bukhari (6406) and Muslim (2694)" />
              </p>

              <p className="text-blue-700 mt-2">
                The Prophet Muhammad ﷺ said: "Nothing is heavier on the scales of a believer on the Day of Resurrection
                than good character. Indeed Allah dislikes the profane, obscene person."
                <InfoTooltip content="Narrated by Abu Darda in Sunan at-Tirmidhi (2002), classified as authentic" />
              </p>

              <p className="text-blue-700 mt-2">
                The Prophet Muhammad ﷺ said: "Cleanliness is half of faith. 'Alhamdulillah' (Praise be to Allah) fills
                the scale. 'Subhan Allah wa Alhamdulillah' (Glory be to Allah and Praise be to Allah) fill up what is
                between the heavens and the earth."
                <InfoTooltip content="Narrated by Abu Malik Al-Ash'ari in Sahih Muslim (223)" />
              </p>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Intercession (Shafa'ah)</h2>
            <TypingAnimation text="On the Day of Judgment, Allah will allow certain individuals to intercede on behalf of others." />

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-blue-800 font-arabic text-xl text-right mb-2">الشَّفَاعَة</p>
              <p className="text-blue-700">
                "Ash-Shafa'ah" - Intercession is when Allah permits certain individuals to plead on behalf of others for
                forgiveness or elevation in rank.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-800 mb-2">Types of Intercession</h3>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>The Great Intercession (Al-Shafa'ah Al-Uzma) - to begin the judgment</li>
                  <li>Intercession for people to enter Paradise</li>
                  <li>Intercession for raising ranks in Paradise</li>
                  <li>Intercession for those who deserve Hellfire to be saved from it</li>
                  <li>Intercession for reducing punishment for some in Hellfire</li>
                </ol>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-800 mb-2">Who Will Intercede?</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>The Prophet Muhammad ﷺ (the greatest intercessor)</li>
                  <li>Other prophets and messengers</li>
                  <li>Angels</li>
                  <li>Martyrs</li>
                  <li>Righteous believers</li>
                  <li>Those who memorized the Quran</li>
                  <li>Those who fasted regularly</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300 mt-4">
              <h3 className="font-bold text-blue-800 mb-2">The Great Intercession</h3>
              <p className="text-blue-700 mb-3">
                On the Day of Judgment, people will be in extreme distress waiting for judgment to begin. They will go
                to various prophets seeking intercession, but each will defer until they reach Prophet Muhammad ﷺ.
              </p>

              <p className="text-blue-700 mb-3">
                The Prophet Muhammad ﷺ described this scene in detail: "The people will fall on their knees on the Day
                of Resurrection, and each nation will follow their prophet, saying, 'O so-and-so, intercede for us!'
                until the right of intercession is given to the Prophet (Muhammad), and that will be the day when Allah
                will raise him to a station of praise and glory (Maqam Mahmud)."
                <InfoTooltip content="Narrated by Abdullah ibn Umar in Sahih al-Bukhari (4718)" />
              </p>

              <p className="text-blue-700 mb-3">
                The Prophet Muhammad ﷺ said: "I will be the leader of the children of Adam on the Day of Resurrection,
                and the first for whom the grave will be opened, and the first to intercede, and the first whose
                intercession will be accepted."
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih Muslim (2278)" />
              </p>

              <p className="text-blue-700">
                The Prophet Muhammad ﷺ also said: "My intercession will be for those of my Ummah who committed major
                sins." And in another narration: "I have been given the choice between having half of my Ummah enter
                Paradise or being granted intercession. I chose intercession, because it is more comprehensive and
                sufficient. Do you think it is for the pious? No, it is for the sinners who are stained with errors."
                <InfoTooltip content="Narrated by Jabir in Sunan at-Tirmidhi (2436) and Ibn Majah (4310), classified as authentic" />
              </p>
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">The Bridge Over Hellfire (As-Sirat)</h2>
            <TypingAnimation text="After judgment, all people must cross a bridge over Hellfire to reach Paradise." />

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-blue-800 font-arabic text-xl text-right mb-2">الصِّرَاط</p>
              <p className="text-blue-700">
                "As-Sirat" - The Bridge is described as being thinner than a hair and sharper than a sword, stretched
                over the depths of Hellfire.
              </p>
            </div>

            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300 mt-4">
              <h3 className="font-bold text-blue-800 mb-2">Crossing the Sirat</h3>
              <p className="text-blue-700 mb-3">
                The Prophet Muhammad ﷺ said: "Then the bridge will be laid across Hell. We (the Companions) asked, 'O
                Messenger of Allah! What is the bridge?' He said, 'It is a slippery (bridge) on which there are hooks
                and thorns that catch people according to their deeds. Some will cross it as quickly as the blink of an
                eye, some like lightning, some like wind, some like fast horses, some running, some walking, some
                crawling, and some will be snatched and thrown into Hell.' The Prophet ﷺ added, 'By Him in Whose Hand is
                my soul, none of you is more eager to claim a right than the believers will be to save their brothers
                (who would be screaming) in the Fire on the Day of Resurrection, when they see that they have been
                saved.'"
                <InfoTooltip content="Narrated by Abu Sa'id Al-Khudri in Sahih al-Bukhari (7439) and Muslim (183)" />
              </p>

              <p className="text-blue-700 mb-3">
                The Prophet Muhammad ﷺ said: "A bridge would be set over the Hell, and I and my Ummah would be the first
                to pass over it. None but the messengers would speak on that day, and the prayer of the messengers on
                that day would be: 'O Allah, grant safety, grant safety.'"
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih Muslim (195)" />
              </p>

              <p className="text-blue-700">
                The Prophet Muhammad ﷺ said: "Trust (Amanah) and kinship (Rahim) will be sent forth and will stand on
                the sides of the Sirat (right and left). The first of you will pass like lightning, then like the wind,
                then like the fastest birds, then like the fastest animals, rushing on account of their deeds."
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih Muslim (195)" />
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-4">
              <h3 className="font-bold text-blue-800 mb-2">Light on the Sirat</h3>
              <p className="text-blue-700">
                Each person will be given light according to their faith and good deeds to help them cross the Sirat.
                For some, this light will be as bright as the sun, while for others, it may be as small as the light on
                their big toe, barely illuminating their steps.
              </p>
              <p className="text-blue-700 mt-2 italic">
                "On the Day you see the believing men and believing women, their light proceeding before them and on
                their right, [it will be said], 'Your good tidings today are gardens beneath which rivers flow, wherein
                you will abide eternally.' That is the great attainment." (Quran 57:12)
              </p>
            </div>
          </div>
        )
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-blue-800 mb-4">Preparing for Judgment</h2>
            <TypingAnimation text="Understanding the judgment process should motivate us to prepare for this momentous day." />

            <div className="bg-blue-100 p-4 rounded-lg border border-blue-300">
              <h3 className="font-bold text-blue-800 mb-2">How to Prepare</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Maintain regular self-accountability before the Final Accountability</li>
                <li>Keep a record of your own deeds to review and improve</li>
                <li>Increase in good deeds that will weigh heavy on the Scales</li>
                <li>Seek forgiveness for sins and make amends for wrongs done to others</li>
                <li>Follow the Sunnah of the Prophet Muhammad ﷺ to be eligible for his intercession</li>
                <li>Strengthen your faith to have more light on the Sirat</li>
                <li>Recite the Quran regularly and implement its teachings</li>
              </ul>
              <p className="text-blue-700 mt-3">
                The Prophet Muhammad ﷺ also said: "Whoever gives respite to a debtor who is in difficulty, or remits his
                debt, Allah will shelter him in His shade on the Day when there will be no shade except His."
                <InfoTooltip content="Narrated by Uqbah ibn Amir in Sahih Muslim (3014)" />
              </p>

              <p className="text-blue-700 mt-2">
                The Prophet Muhammad ﷺ said: "Whoever relieves a believer of a hardship in this world, Allah will
                relieve him of a hardship on the Day of Resurrection. Whoever makes things easy for one in difficulty,
                Allah will make things easy for him in this world and in the Hereafter."
                <InfoTooltip content="Narrated by Abu Hurairah in Sahih Muslim (2699)" />
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-4">
              <h3 className="font-bold text-blue-800 mb-2">The Prophet's Advice</h3>
              <p className="text-blue-700">
                The Prophet Muhammad ﷺ said: "The clever person is the one who subjugates his soul and works for what
                comes after death, and the incapable person is the one who follows his desires and puts his hope in
                Allah."
                <InfoTooltip content="Narrated by At-Tirmidhi" />
              </p>
              <p className="text-blue-700 mt-2">
                He also said: "Be mindful of Allah, and Allah will protect you. Be mindful of Allah, and you will find
                Him in front of you. If you ask, ask of Allah; if you seek help, seek help of Allah. Know that if the
                whole world were to gather together to benefit you with anything, it would benefit you only with
                something that Allah had already prescribed for you."
                <InfoTooltip content="Narrated by At-Tirmidhi" />
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-4">
              <h3 className="font-bold text-blue-800 mb-2">Final Reflection</h3>
              <p className="text-blue-700">
                The Day of Judgment is a reality that every soul will face. Our preparation for it should be our highest
                priority in this worldly life. By understanding the details of what will occur, we can better prepare
                ourselves through sincere faith, righteous deeds, and constant vigilance over our actions.
              </p>
              <p className="text-blue-700 mt-2">
                Remember that Allah's mercy is vast, but His justice is perfect. We should strive to earn His mercy
                through obedience and good deeds while being mindful of His justice in all our affairs.
              </p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl shadow-xl p-6 md:p-8 max-w-4xl mx-auto">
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
                : "bg-blue-100 text-blue-800 hover:bg-blue-200"
            }`}
            disabled={currentStep === 0}
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            {currentStep === totalSteps - 1 ? "Continue to Iman Check" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}
