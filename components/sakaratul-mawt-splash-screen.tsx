"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SakaratulMawtScene } from "@/components/sakaratul-mawt-scene"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Info, BookOpen, Users, Heart, Feather, MessageCircle, Clock, HelpCircle, X } from "lucide-react"
import { ImanCheck } from "./iman-check"

interface SakaratulMawtSplashScreenProps {
  onComplete: () => void
  isFirstScreen?: boolean
}

export function SakaratulMawtSplashScreen({ onComplete, isFirstScreen = false }: SakaratulMawtSplashScreenProps) {
  const [activeTab, setActiveTab] = useState<string>("believer")
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [hasExplored, setHasExplored] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [showWelcomeTitle, setShowWelcomeTitle] = useState(isFirstScreen)
  const [showImanCheck, setShowImanCheck] = useState(false)

  useEffect(() => {
    // Show hint after 10 seconds if user hasn't explored any topics
    const timer = setTimeout(() => {
      if (!hasExplored) {
        setShowHint(true)
      }
    }, 10000)

    return () => clearTimeout(timer)
  }, [hasExplored])

  // Mark as explored when a topic is selected
  useEffect(() => {
    if (selectedTopic) {
      setHasExplored(true)
      setShowHint(false)
    }
  }, [selectedTopic])

  // Add this function to handle the button click
  const handleBeginJourney = () => {
    console.log("Begin Journey button clicked")
    if (isFirstScreen) {
      setShowWelcomeTitle(false)
    }
    // Call onComplete instead of onContinue
    onComplete()
    console.log("onComplete called")
  }

  const handleTestIman = () => {
    setShowImanCheck(true)
  }

  const handleImanCheckComplete = (score: number) => {
    // Update the iman percentage based on knowledge check performance
    const imanBoost = Math.floor(score / 10) // Convert score to a small iman boost

    // We'll pass this information to the parent component
    setShowImanCheck(false)

    // Call onComplete instead of onContinue
    handleBeginJourney()
  }

  // Sample knowledge check questions
  const imanCheckQuestions = [
    {
      id: 1,
      text: "What is Sakaratul Mawt?",
      options: [
        { value: "a", label: "The moment when the soul enters the body" },
        { value: "b", label: "The agony or pangs of death when the soul leaves the body" },
        { value: "c", label: "The questioning in the grave" },
        { value: "d", label: "The Day of Judgment" },
      ],
      correctAnswer: "b",
      explanation: "Sakaratul Mawt refers to the agony or pangs of death - the moments when the soul leaves the body.",
      stage: "death",
    },
    {
      id: 2,
      text: "How do angels appear to a believer at the time of death?",
      options: [
        { value: "a", label: "With severe faces and dark forms" },
        { value: "b", label: "They don't appear at all" },
        { value: "c", label: "With bright faces and white shrouds" },
        { value: "d", label: "In human form only" },
      ],
      correctAnswer: "c",
      explanation:
        "For the believer, angels of mercy come with white shrouds and good news. Their faces are bright and they bring tidings of Allah's pleasure and Paradise.",
      stage: "death",
    },
    {
      id: 3,
      text: "What is the significance of the last words in Islam?",
      options: [
        { value: "a", label: "They have no special significance" },
        { value: "b", label: "They determine how long one stays in the grave" },
        { value: "c", label: "They should be the testimony of faith (Shahada)" },
        { value: "d", label: "They must be in Arabic to be valid" },
      ],
      correctAnswer: "c",
      explanation:
        "The Prophet Muhammad (PBUH) taught that whoever's last words are the testimony of faith (La ilaha illa Allah) will enter Paradise.",
      stage: "death",
    },
  ]

  // Topics with their content - now with different content for believer vs disbeliever
  const topics = {
    definition: {
      title: "What is Sakaratul Mawt?",
      believerContent: (
        <>
          <p className="mb-3">
            Sakaratul Mawt refers to the agony or pangs of death - the moments when the soul leaves the body. For the
            believer, while there may be some difficulty, this transition is eased by Allah's mercy.
          </p>
          <p className="mb-3">
            The Prophet Muhammad (PBUH) described that for the believer, death can be as gentle as a hair being pulled
            from dough, especially for those who lived righteously and remembered Allah often.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              وَجَاءَتْ سَكْرَةُ الْمَوْتِ بِالْحَقِّ ۖ ذَٰلِكَ مَا كُنتَ مِنْهُ تَحِيدُ
            </p>
            <p className="text-sm italic mt-2">
              "And the intoxication (sakrat) of death will bring the truth; that is what you were trying to avoid."
              <br />— Quran 50:19
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            Sakaratul Mawt refers to the severe agony or pangs of death - the painful moments when the soul is forcibly
            extracted from the body of a disbeliever.
          </p>
          <p className="mb-3">
            For those who rejected faith, this moment brings the harsh reality they avoided confronting in life. The
            Quran describes this as a time of great distress and regret for disbelievers.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              وَجَاءَتْ سَكْرَةُ الْمَوْتِ بِالْحَقِّ ۖ ذَٰلِكَ مَا كُنتَ مِنْهُ تَحِيدُ
            </p>
            <p className="text-sm italic mt-2">
              "And the intoxication (sakrat) of death will bring the truth; that is what you were trying to avoid."
              <br />— Quran 50:19
            </p>
          </div>
        </>
      ),
      icon: <Info className="h-5 w-5" />,
      position: "top-20 left-6",
    },
    angels: {
      title: "Angels at Death",
      believerContent: (
        <>
          <p className="mb-3">
            For the believer, angels of mercy come with white shrouds and good news. Their faces are bright and they
            bring tidings of Allah's pleasure and Paradise.
          </p>
          <p className="mb-3">
            The Angel of Death addresses the believer's soul gently, saying: "O good soul, come out to forgiveness and
            pleasure from Allah." The soul then comes out easily like a drop of water flowing from a water skin.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              الَّذِينَ تَتَوَفَّاهُمُ الْمَلَائِكَةُ طَيِّبِينَ ۙ يَقُولُونَ سَلَامٌ عَلَيْكُمُ ادْخُلُوا الْجَنَّةَ بِمَا كُنتُمْ تَعْمَلُونَ
            </p>
            <p className="text-sm italic mt-2">
              "Those whose lives the angels take while they are in a pious state, saying to them: Peace be upon you,
              enter Paradise for what you used to do."
              <br />— Quran 16:32
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            For the disbeliever, angels with severe faces come. They carry rough cloths from Hell and bring news of
            Allah's anger and punishment.
          </p>
          <p className="mb-3">
            The Angel of Death addresses the disbeliever's soul harshly, saying: "O evil soul, come out to the wrath of
            Allah." The soul is then extracted painfully, like a thorny branch being pulled through wet wool.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              وَلَوْ تَرَىٰ إِذْ يَتَوَفَّى الَّذِينَ كَفَرُوا ۙ الْمَلَائِكَةُ يَضْرِبُونَ وُجُوهَهُمْ وَأَدْبَارَهُمْ وَذُوقُوا عَذَابَ الْحَرِيقِ
            </p>
            <p className="text-sm italic mt-2">
              "And if you could see when the angels take the souls of those who disbelieved, striking their faces and
              their backs and [saying], 'Taste the punishment of the Burning Fire.'"
              <br />— Quran 8:50
            </p>
          </div>
        </>
      ),
      icon: <Users className="h-5 w-5" />,
      position: "top-40 right-6",
    },
    soul: {
      title: "The Soul's Departure",
      believerContent: (
        <>
          <p className="mb-3">
            For the believer, the soul comes out easily and is received by angels of mercy. It is described as flowing
            out like a drop of water from a water skin, with minimal resistance.
          </p>
          <p className="mb-3">
            After leaving the body, the believer's soul is wrapped in fragrant shrouds from Paradise and carried upward
            through the heavens, where it is welcomed by other souls and angels.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              إذا حضر المؤمن أتته ملائكة الرحمة بحريرة بيضاء فيقولون: اخرجي راضية مرضيا عنك إلى روح الله وريحان ورب غير
              غضبان
            </p>
            <p className="text-sm italic mt-2">
              "The Prophet (PBUH) said: 'When the believer is about to depart from this world, angels with faces as
              bright as the sun descend... Then the Angel of Death comes and sits at his head and says, 'O good soul,
              come out to forgiveness and pleasure from Allah!'"
              <br />— Narrated in Musnad Ahmad and Abu Dawud
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            For the disbeliever, the soul is extracted harshly and painfully. It is described as being pulled out like a
            thorny branch being dragged through wet wool, tearing at the body.
          </p>
          <p className="mb-3">
            After leaving the body, the disbeliever's soul is wrapped in coarse cloths from Hell and carried upward, but
            the gates of heaven are not opened for it, and it is cast down to earth.
          </p>
          <p className="text-sm italic">
            "The Prophet (PBUH) said regarding the disbeliever's soul: 'It is dragged out like a skewer is pulled
            through wet wool, tearing the veins and nerves.'"
            <br />— Narrated in various hadith collections
          </p>
        </>
      ),
      icon: <Feather className="h-5 w-5" />,
      position: "bottom-40 left-1/2 -translate-x-1/2",
    },
    lastWords: {
      title: "Last Words",
      believerContent: (
        <>
          <p className="mb-3">
            The believer is blessed to have their last words be the testimony of faith (Shahada): "La ilaha illa Allah"
            (There is no god but Allah). Family members are encouraged to prompt this gently.
          </p>
          <p className="mb-3">
            The Prophet Muhammad (PBUH) taught that whoever's last words are the testimony of faith will enter Paradise.
            Believers often die with Allah's name on their lips or while in a state of worship.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              من كان آخر كلامه لا إله إلا الله دخل الجنة
            </p>
            <p className="text-sm italic mt-2">
              "The Prophet (PBUH) said: 'He whose last words are La ilaha illa Allah will enter Paradise.'"
              <br />— Abu Dawud and authenticated by Al-Albani
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            The disbeliever often dies in a state of regret, confusion, or denial. Their last words may reflect worldly
            attachments or express despair at the reality they now face.
          </p>
          <p className="mb-3">
            The Quran mentions that some disbelievers ask to be sent back to life at this point, saying "My Lord, send
            me back that I might do righteousness," but this request is denied as the time for action has passed.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              حَتَّىٰ إِذَا جَاءَ أَحَدَهُمُ الْمَوْتُ قَالَ رَبِّ ارْجِعُونِ ۝ لَعَلِّي أَعْمَلُ صَالِحًا فِيمَا تَرَكْتُ ۚ كَلَّا ۚ إِنَّهَا كَلِمَةٌ هُوَ قَائِلُهَا
            </p>
            <p className="text-sm italic mt-2">
              "Until, when death comes to one of them, he says, 'My Lord, send me back that I might do righteousness in
              that which I left behind.' No! It is only a word he is saying."
              <br />— Quran 23:99-100
            </p>
          </div>
        </>
      ),
      icon: <MessageCircle className="h-5 w-5" />,
      position: "bottom-20 left-6",
    },
    signs: {
      title: "Signs of Approaching Death",
      believerContent: (
        <>
          <p className="mb-3">For believers, physical signs of approaching death include:</p>
          <ul className="list-disc pl-5 mb-3 space-y-1">
            <li>The sinking of temples</li>
            <li>The nose becoming pointy</li>
            <li>The skin stretching</li>
            <li>The extremities becoming cold</li>
            <li>Changes in breathing patterns</li>
          </ul>
          <p className="mb-3">
            Some believers may also experience spiritual signs like seeing angels, smiling, or expressing joy as death
            approaches, indicating the good news they are receiving.
          </p>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">For disbelievers, physical signs of approaching death include:</p>
          <ul className="list-disc pl-5 mb-3 space-y-1">
            <li>The sinking of temples</li>
            <li>The nose becoming pointy</li>
            <li>The skin stretching</li>
            <li>The extremities becoming cold</li>
            <li>Changes in breathing patterns</li>
          </ul>
          <p className="mb-3">
            Some disbelievers may show signs of extreme fear, distress, or agitation as death approaches, possibly
            reflecting the spiritual reality they are beginning to witness.
          </p>
        </>
      ),
      icon: <Clock className="h-5 w-5" />,
      position: "top-60 left-6",
    },
    preparation: {
      title: "Preparing for Death",
      believerContent: (
        <>
          <p className="mb-3">Believers prepare for death by:</p>
          <ul className="list-disc pl-5 mb-3 space-y-1">
            <li>Maintaining regular prayers and worship</li>
            <li>Seeking forgiveness and repenting sincerely</li>
            <li>Fulfilling obligations to others and settling debts</li>
            <li>Making a will (wasiyah) for up to one-third of one's wealth</li>
            <li>Remembering death often as a reminder of life's temporary nature</li>
          </ul>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              أكثروا من ذكر هادم اللذات
            </p>
            <p className="text-sm italic mt-2">
              "The Prophet (PBUH) said: 'Remember frequently the destroyer of pleasures [i.e., death].'"
              <br />— Narrated by Tirmidhi, Ibn Majah, and others
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            The disbeliever often fails to prepare for death, living as if they will never die or avoiding the thought
            altogether. The Quran describes such people as being in a state of heedlessness.
          </p>
          <p className="mb-3">
            Instead of preparing for the afterlife, they focus exclusively on worldly gains and pleasures, not realizing
            that these will not benefit them after death.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُّعْرِضُونَ
            </p>
            <p className="text-sm italic mt-2">
              "Their reckoning has approached for the people, while they are in heedlessness turning away."
              <br />— Quran 21:1
            </p>
          </div>
        </>
      ),
      icon: <BookOpen className="h-5 w-5" />,
      position: "bottom-20 right-6",
    },
    repentance: {
      title: "Repentance at Death",
      believerContent: (
        <>
          <p className="mb-3">
            The believer strives to repent continuously throughout life, not waiting until death approaches. They
            understand that sincere repentance is accepted until the signs of death appear.
          </p>
          <p className="mb-3">
            Even on their deathbed, believers seek forgiveness for any shortcomings, maintaining hope in Allah's mercy
            while also fearing His justice - a balanced state praised in the Quran.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              إن الله يقبل توبة العبد ما لم يغرغر
            </p>
            <p className="text-sm italic mt-2">
              "The Prophet (PBUH) said: 'Allah accepts the repentance of His servant as long as the death rattle has not
              begun.'"
              <br />— Narrated by Tirmidhi
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            For the disbeliever, repentance at the moment of death is not accepted. The Quran clearly states that
            last-minute repentance when death is evident does not benefit those who persisted in disbelief throughout
            their lives.
          </p>
          <p className="mb-3">
            This emphasizes the importance of not delaying faith and repentance, as no one knows when death will come.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              وَلَيْسَتِ التَّوْبَةُ لِلَّذِينَ يَعْمَلُونَ السَّيِّئَاتِ حَتَّىٰ إِذَا حَضَرَ أَحَدَهُمُ الْمَوْتُ قَالَ إِنِّي تُبْتُ الْآنَ
            </p>
            <p className="text-sm italic mt-2">
              "Allah says in the Quran: 'And of no effect is the repentance of those who continue to do evil deeds until
              death faces one of them and he says: 'Now I repent'.'"
              <br />— Quran 4:18
            </p>
          </div>
        </>
      ),
      icon: <Heart className="h-5 w-5" />,
      position: "top-60 right-6",
    },
    questions: {
      title: "Common Questions",
      believerContent: (
        <>
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-amber-400">Q: Will a believer feel pain at death?</h4>
              <p>
                A: While there may be some physical discomfort, the believer's death is eased by Allah. The Prophet
                (PBUH) compared it to the pain of a bite or sting that is quickly relieved by the joy of meeting Allah.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-amber-400">
                Q: What should believers do when attending someone's death?
              </h4>
              <p>
                A: They should encourage the shahada, recite Surah Yasin, make dua, and turn the dying person to face
                the qibla if possible. They should speak good words and offer comfort.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-amber-400">Q: Can a believer see Paradise before death?</h4>
              <p>
                A: Some believers may be shown glimpses of their place in Paradise as death approaches, bringing them
                joy and peace in their final moments.
              </p>
            </div>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-amber-400">Q: How painful is death for a disbeliever?</h4>
              <p>
                A: According to hadith, it is extremely painful - described as being like a thorny branch pulled through
                wet wool, tearing the veins and nerves. This physical pain is compounded by spiritual anguish.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-amber-400">Q: Can a lifelong disbeliever convert at death?</h4>
              <p>
                A: The Quran states that repentance is not accepted once the signs of death are evident. However, if
                someone sincerely embraces faith before these signs appear, their conversion may be valid.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-amber-400">Q: Do disbelievers see Hell before death?</h4>
              <p>
                A: According to hadith, disbelievers may be shown their place in Hell before death, adding to their
                distress and regret in their final moments.
              </p>
            </div>
          </div>
        </>
      ),
      icon: <HelpCircle className="h-5 w-5" />,
      position: "bottom-40 left-1/2 -translate-x-1/2",
    },
  }

  // Get the appropriate content based on the active tab
  const getTopicContent = (topicKey: string) => {
    const topic = topics[topicKey as keyof typeof topics]
    return activeTab === "believer" ? topic.believerContent : topic.disbelieverContent
  }

  return (
    console.log("Rendering SakaratulMawtSplashScreen", { showImanCheck, hasExplored }),
    (
      <Card className="w-full bg-slate-800 text-white border-slate-700 pt-4">
        {showImanCheck ? (
          <ImanCheck
            questions={imanCheckQuestions}
            onComplete={handleImanCheckComplete}
            stage="Moment of Death"
            soundEnabled={false}
            initialImanPercentage={50} // Default starting value
          />
        ) : (
          <>
            <CardHeader className="text-center">
              {showWelcomeTitle ? (
                <>
                  <CardTitle className="text-3xl font-bold text-amber-500">Welcome to Barzaq</CardTitle>
                  <CardDescription className="text-slate-300 text-lg">
                    An Islamic Journey Through the Afterlife
                  </CardDescription>
                </>
              ) : (
                <>
                  <CardTitle className="text-2xl font-bold text-amber-500">Sakaratul Mawt (Moment of Death)</CardTitle>
                  <CardDescription className="text-slate-300">
                    Explore the Islamic understanding of death and prepare for the journey ahead
                  </CardDescription>
                </>
              )}
            </CardHeader>

            <CardContent className="space-y-6 relative">
              {isFirstScreen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mb-6 bg-slate-700 p-4 rounded-md"
                >
                  <h3 className="font-semibold text-amber-400 mb-2">Begin Your Journey</h3>
                  <p className="text-sm text-slate-300 mb-3">
                    This educational game is based on authentic Islamic teachings about the afterlife journey. You will
                    explore the stages from death to final destination, answering questions based on Islamic knowledge.
                  </p>
                  <div className="pl-4 border-l-4 border-amber-500/50 my-4">
                    <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
                      كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَنَبْلُوكُم بِالشَّرِّ وَالْخَيْرِ فِتْنَةً ۖ وَإِلَيْنَا تُرْجَعُونَ
                    </p>
                    <p className="text-sm italic mt-2">
                      "Every soul will taste death. And We test you with evil and with good as trial; and to Us you will
                      be returned."
                      <br />— Quran 21:35
                    </p>
                  </div>
                </motion.div>
              )}
              <Tabs defaultValue="believer" value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid grid-cols-2 bg-slate-700 mb-4">
                  <TabsTrigger
                    value="believer"
                    className="data-[state=active]:bg-blue-700 data-[state=active]:text-white"
                  >
                    Believer's Experience
                  </TabsTrigger>
                  <TabsTrigger
                    value="disbeliever"
                    className="data-[state=active]:bg-red-800 data-[state=active]:text-white"
                  >
                    Disbeliever's Experience
                  </TabsTrigger>
                </TabsList>

                <div className="relative">
                  <TabsContent value="believer" className="mt-0">
                    <SakaratulMawtScene state="believer" intensity="medium" interactive={false} />
                  </TabsContent>

                  <TabsContent value="disbeliever" className="mt-0">
                    <SakaratulMawtScene state="disbeliever" intensity="medium" interactive={false} />
                  </TabsContent>

                  {/* Interactive topic buttons */}
                  {Object.entries(topics).map(([key, topic]) => (
                    <div key={key} className={`absolute ${topic.position} z-20`}>
                      <Button
                        variant="outline"
                        size="icon"
                        className={`rounded-full bg-slate-800/80 border-amber-500/50 hover:bg-slate-700/80 ${selectedTopic === key ? "ring-2 ring-amber-500" : ""}`}
                        onClick={() => setSelectedTopic(key)}
                      >
                        {topic.icon}
                      </Button>
                    </div>
                  ))}

                  {/* Hint animation */}
                  <AnimatePresence>
                    {showHint && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-500/80 text-white px-4 py-2 rounded-lg text-center z-30"
                      >
                        <p>Click on the icons to learn more about death in Islam</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Tabs>

              {/* Topic information panel */}
              <AnimatePresence>
                {selectedTopic && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="bg-slate-700 p-4 rounded-md relative"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 h-6 w-6 text-slate-400 hover:text-white"
                      onClick={() => setSelectedTopic(null)}
                    >
                      <X size={16} />
                    </Button>

                    <h3 className="font-semibold text-amber-400 mb-2">
                      {topics[selectedTopic as keyof typeof topics].title}
                    </h3>
                    <div className="text-sm text-slate-300">{getTopicContent(selectedTopic)}</div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="bg-slate-700/50 p-4 rounded-md">
                <h3 className="font-semibold text-amber-400 mb-2">Prepare for Your Journey</h3>
                <p className="text-sm text-slate-300">
                  Explore the topics above to learn about the Islamic understanding of death. This knowledge will help
                  you answer the questions in the upcoming stages and guide your journey through the afterlife.
                </p>
                <p className="text-sm text-slate-300 mt-2">
                  Remember that in Islam, death is not the end but a transition to the next phase of existence. How you
                  lived your life determines how you will experience death and what awaits you beyond.
                </p>
              </div>
            </CardContent>

            <CardFooter className="flex justify-between">
              <div className="text-sm text-slate-400">
                {hasExplored
                  ? "You've explored some topics. Ready to continue?"
                  : "Explore the topics by clicking on the two tabs and their six attendant icons each to experience the Believer's and Disbeliever's status at death, before you continue the journey"}
              </div>
              {hasExplored && (
                <div className="flex gap-3">
                  <Button
                    onClick={handleTestIman}
                    variant="outline"
                    className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10"
                  >
                    Test Your Iman
                  </Button>
                  <Button onClick={handleBeginJourney} className="bg-amber-600 hover:bg-amber-700 text-white">
                    {isFirstScreen ? "Begin the Journey" : "Continue to Questions"}{" "}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}
            </CardFooter>
          </>
        )}
      </Card>
    )
  )
}
