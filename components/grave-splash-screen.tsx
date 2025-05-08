"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Info, BookOpen, Users, Feather, Clock, HelpCircle, X, Skull, Sun } from "lucide-react"

interface GraveSplashScreenProps {
  onContinue: () => void
  faithScore?: number
}

export function GraveSplashScreen({ onContinue, faithScore = 50 }: GraveSplashScreenProps) {
  const [activeTab, setActiveTab] = useState<string>("believer")
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [hasExplored, setHasExplored] = useState(false)
  const [showHint, setShowHint] = useState(false)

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

  // Topics with their content - different content for believer vs disbeliever
  const topics = {
    definition: {
      title: "Life in the Grave",
      believerContent: (
        <>
          <p className="mb-3">
            The grave (Qabr) is the first stage of the afterlife journey. For the believer, after the initial
            questioning, the grave becomes a garden from the gardens of Paradise.
          </p>
          <p className="mb-3">
            The Prophet Muhammad (PBUH) said that the grave of the believer is expanded as far as the eye can see,
            filled with light, and made comfortable. The believer rests peacefully, looking forward to the Day of
            Judgment.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              إِنَّمَا الْقَبْرُ رَوْضَةٌ مِنْ رِيَاضِ الْجَنَّةِ أَوْ حُفْرَةٌ مِنْ حُفَرِ النَّارِ
            </p>
            <p className="text-sm italic mt-2">
              "Indeed, the grave is either a garden from the gardens of Paradise or a pit from the pits of Hell."
              <br />— Narrated by Tirmidhi
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            For the disbeliever, the grave becomes a pit from the pits of Hell. After failing the questioning, the
            disbeliever faces immediate punishment.
          </p>
          <p className="mb-3">
            The Prophet Muhammad (PBUH) described that the grave of the disbeliever is constricted until the ribs cross
            over each other, filled with darkness, and made a place of torment until the Day of Judgment.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              إِنَّمَا الْقَبْرُ رَوْضَةٌ مِنْ رِيَاضِ الْجَنَّةِ أَوْ حُفْرَةٌ مِنْ حُفَرِ النَّارِ
            </p>
            <p className="text-sm italic mt-2">
              "Indeed, the grave is either a garden from the gardens of Paradise or a pit from the pits of Hell."
              <br />— Narrated by Tirmidhi
            </p>
          </div>
        </>
      ),
      icon: <Info className="h-5 w-5" />,
      position: "top-20 left-6",
    },
    questioning: {
      title: "The Questioning",
      believerContent: (
        <>
          <p className="mb-3">
            Soon after burial, two angels called Munkar and Nakir visit the deceased to question them. They ask three
            fundamental questions: "Who is your Lord? What is your religion? Who is your Prophet?"
          </p>
          <p className="mb-3">
            The believer answers confidently: "My Lord is Allah, my religion is Islam, and my Prophet is Muhammad."
            Allah strengthens the believers with the firm word, enabling them to answer correctly.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ
            </p>
            <p className="text-sm italic mt-2">
              "Allah keeps firm those who believe, with the firm word, in worldly life and in the Hereafter."
              <br />— Quran 14:27
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            When Munkar and Nakir question the disbeliever, they are unable to answer correctly. When asked "Who is your
            Lord?" they stammer in confusion, saying "Ah, ah, I don't know."
          </p>
          <p className="mb-3">
            This failure to answer correctly leads to immediate punishment. The angels strike the disbeliever with iron
            hammers, causing immense suffering that all creatures except humans and jinn can hear.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-sm italic mt-2">
              "The Prophet (PBUH) said: 'When the disbeliever is questioned in the grave and cannot answer, he is struck
              with an iron hammer so hard that all creatures except humans and jinn hear his cry.'"
              <br />— Narrated in various hadith collections
            </p>
          </div>
        </>
      ),
      icon: <Users className="h-5 w-5" />,
      position: "top-40 right-6",
    },
    expansion: {
      title: "Expansion or Constriction",
      believerContent: (
        <>
          <p className="mb-3">
            After successfully answering the questions, the believer's grave is expanded as far as the eye can see. It
            becomes spacious and comfortable, filled with light and pleasant fragrances.
          </p>
          <p className="mb-3">
            A window to Paradise is opened for the believer, allowing them to see their place there and to feel its
            breeze. This brings joy and anticipation for the final resurrection.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-sm italic mt-2">
              "The Prophet (PBUH) said: 'When a believer answers the questions correctly, his grave is expanded to 70
              cubits by 70 cubits and filled with light. Then a window to Paradise is opened for him, and its fresh air
              and fragrance reach him.'"
              <br />— Narrated in various hadith collections
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            After failing to answer the questions, the disbeliever's grave is constricted until their ribs cross over
            each other, causing immense physical suffering and distress.
          </p>
          <p className="mb-3">
            A window to Hell is opened, allowing the heat and toxic fumes of Hell to reach the disbeliever. They are
            shown their place in Hell daily, adding psychological torment to their physical suffering.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-sm italic mt-2">
              "The Prophet (PBUH) said: 'The grave of the disbeliever is constricted until his ribs cross over each
              other. Then a window to Hell is opened for him, and its heat and poisonous wind reach him.'"
              <br />— Narrated in various hadith collections
            </p>
          </div>
        </>
      ),
      icon: <Skull className="h-5 w-5" />,
      position: "top-60 left-6",
    },
    time: {
      title: "Perception of Time",
      believerContent: (
        <>
          <p className="mb-3">
            For the believer, time in the grave passes quickly and pleasantly. Some scholars suggest that the believer
            may experience a state similar to a pleasant dream or restful sleep.
          </p>
          <p className="mb-3">
            The Quran indicates that when resurrected, people will feel as if they stayed in their graves for only a day
            or part of a day, suggesting that the perception of time changes in the afterlife.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              كَأَنَّهُمْ يَوْمَ يَرَوْنَهَا لَمْ يَلْبَثُوا إِلَّا عَشِيَّةً أَوْ ضُحَاهَا
            </p>
            <p className="text-sm italic mt-2">
              "On the Day they see it, it will be as though they had not remained [in the world] except for an afternoon
              or a morning thereof."
              <br />— Quran 79:46
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            For the disbeliever, time in the grave feels prolonged and agonizing. Each moment of punishment feels
            extended, making the period until resurrection seem endless.
          </p>
          <p className="mb-3">
            The torment continues day and night without interruption, and the disbeliever becomes increasingly fearful
            of the greater punishment that awaits on the Day of Judgment.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              النَّارُ يُعْرَضُونَ عَلَيْهَا غُدُوًّا وَعَشِيًّا ۖ وَيَوْمَ تَقُومُ السَّاعَةُ أَدْخِلُوا آلَ فِرْعَوْنَ أَشَدَّ الْعَذَابِ
            </p>
            <p className="text-sm italic mt-2">
              "The Fire, they are exposed to it morning and evening. And the Day the Hour appears [it will be said],
              'Make the people of Pharaoh enter the severest punishment.'"
              <br />— Quran 40:46
            </p>
          </div>
        </>
      ),
      icon: <Clock className="h-5 w-5" />,
      position: "bottom-20 left-6",
    },
    awareness: {
      title: "Awareness in the Grave",
      believerContent: (
        <>
          <p className="mb-3">
            The believer maintains awareness in the grave and can recognize visitors. The Prophet Muhammad (PBUH) taught
            that the deceased can hear the footsteps of those who attend their funeral as they walk away.
          </p>
          <p className="mb-3">
            Believers can also benefit from the prayers, charity, and good deeds performed on their behalf by the
            living. These acts can increase their comfort and elevate their status.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-sm italic mt-2">
              "The Prophet (PBUH) said: 'When a person dies, all his deeds come to an end except three: ongoing charity,
              beneficial knowledge, or a righteous child who prays for him.'"
              <br />— Sahih Muslim
            </p>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            The disbeliever also maintains awareness in the grave but experiences it as a source of suffering. They can
            recognize what they have lost and the punishment that awaits them.
          </p>
          <p className="mb-3">
            Unlike believers, disbelievers cannot benefit from prayers or good deeds performed by the living. Their fate
            is sealed by their own choices in life, and no intercession can help them.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              فَمَا تَنفَعُهُمْ شَفَاعَةُ الشَّافِعِينَ
            </p>
            <p className="text-sm italic mt-2">
              "So there will not benefit them the intercession of [any] intercessors."
              <br />— Quran 74:48
            </p>
          </div>
        </>
      ),
      icon: <Feather className="h-5 w-5" />,
      position: "bottom-40 left-1/2 -translate-x-1/2",
    },
    cycles: {
      title: "Day and Night",
      believerContent: (
        <>
          <p className="mb-3">
            The believer experiences a pleasant cycle of day and night in the grave. During the day, they may receive
            the light and blessings of Paradise, and at night, they rest peacefully.
          </p>
          <p className="mb-3">
            Some scholars suggest that the souls of believers may be allowed to visit each other or even visit their
            families on special occasions like Fridays, though they cannot communicate directly with the living.
          </p>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            For the disbeliever, the cycle of day and night brings no relief. The Quran mentions that some are exposed
            to the Fire morning and evening, suggesting a continuous cycle of torment.
          </p>
          <p className="mb-3">
            This constant exposure to punishment without respite adds to the psychological suffering of the disbeliever,
            as there is no moment of peace or relief to look forward to.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              النَّارُ يُعْرَضُونَ عَلَيْهَا غُدُوًّا وَعَشِيًّا
            </p>
            <p className="text-sm italic mt-2">
              "The Fire, they are exposed to it morning and evening."
              <br />— Quran 40:46
            </p>
          </div>
        </>
      ),
      icon: <Sun className="h-5 w-5" />,
      position: "bottom-20 right-6",
    },
    questions: {
      title: "Common Questions",
      believerContent: (
        <>
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-amber-400">Q: Can the living benefit the dead?</h4>
              <p>
                A: Yes, the living can benefit the deceased believer through prayers, charity given on their behalf,
                Hajj performed for them, and reciting Quran for them. These good deeds can increase their comfort in the
                grave.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-amber-400">Q: Do all believers face the same experience?</h4>
              <p>
                A: The experience varies based on the level of faith and good deeds. Some believers may face temporary
                punishment for major sins before eventually receiving comfort, while the most righteous may experience
                only bliss.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-amber-400">Q: How long does one stay in the grave?</h4>
              <p>
                A: From death until the Day of Resurrection, which only Allah knows when it will occur. However, the
                perception of time in the grave differs from worldly time.
              </p>
            </div>
          </div>
        </>
      ),
      disbelieverContent: (
        <>
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-amber-400">Q: Is the punishment in the grave physical?</h4>
              <p>
                A: Islamic scholars explain that the punishment has both physical and spiritual dimensions. The body
                experiences a form of suffering appropriate to its state, while the soul experiences the full reality of
                the punishment.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-amber-400">Q: Do all disbelievers face the same punishment?</h4>
              <p>
                A: The severity varies based on the extent of disbelief and evil deeds. Those who actively opposed truth
                and spread corruption face greater punishment than those who simply disbelieved out of ignorance.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-amber-400">Q: Can anything reduce the punishment?</h4>
              <p>
                A: According to mainstream Islamic belief, once a person dies in a state of disbelief, nothing can
                reduce or remove their punishment. This emphasizes the importance of faith and repentance during life.
              </p>
            </div>
          </div>
        </>
      ),
      icon: <HelpCircle className="h-5 w-5" />,
      position: "top-40 left-6",
    },
    literature: {
      title: "In Islamic Literature",
      believerContent: (
        <>
          <p className="mb-3">
            The grave's condition for believers is described in numerous hadith collections. Books like "Kitab al-Ruh"
            by Ibn Qayyim al-Jawziyya compile these narrations and explain their meanings.
          </p>
          <p className="mb-3">
            Islamic scholars throughout history have emphasized the importance of remembering the grave as a motivation
            for righteous living. The Prophet Muhammad (PBUH) encouraged frequent remembrance of death and preparation
            for the grave.
          </p>
        </>
      ),
      disbelieverContent: (
        <>
          <p className="mb-3">
            The punishment of the grave for disbelievers is described in detail in hadith literature and Quranic
            commentaries. These descriptions serve as warnings about the consequences of rejecting faith.
          </p>
          <p className="mb-3">
            Many classical scholars wrote about the torments of the grave to encourage believers to remain steadfast and
            to invite non-believers to consider the afterlife before it's too late.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-sm italic mt-2">
              "The Prophet (PBUH) said: 'Seek refuge with Allah from the punishment of the grave,' and he would often
              make this supplication in his prayers."
              <br />— Narrated in Sahih Muslim
            </p>
          </div>
        </>
      ),
      icon: <BookOpen className="h-5 w-5" />,
      position: "top-60 right-6",
    },
  }

  // Get the appropriate content based on the active tab
  const getTopicContent = (topicKey: string) => {
    const topic = topics[topicKey as keyof typeof topics]
    return activeTab === "believer" ? topic.believerContent : topic.disbelieverContent
  }

  // Grave visualization component
  const GraveVisualization = ({ type }: { type: "believer" | "disbeliever" }) => {
    const isBeliever = type === "believer"

    return (
      <div className="relative h-64 bg-slate-900 rounded-md overflow-hidden">
        {/* Ground */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-slate-900"></div>

        {/* Grave outline */}
        <div
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
          ${
            isBeliever
              ? "w-3/4 h-32 bg-green-900/20 border border-green-500/30"
              : "w-1/3 h-40 bg-red-900/20 border border-red-500/30"
          } 
          rounded-md`}
        ></div>

        {/* Light or darkness effect */}
        <motion.div
          className={`absolute inset-0 ${isBeliever ? "bg-green-500/10" : "bg-red-900/30"}`}
          animate={{
            opacity: isBeliever ? [0.1, 0.2, 0.1] : [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />

        {/* Angels or punishment visualization */}
        {isBeliever ? (
          <>
            {/* Light rays for believer */}
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-20 bg-green-400/30"
                style={{
                  top: "20%",
                  left: `${30 + i * 10}%`,
                  transformOrigin: "bottom",
                }}
                animate={{
                  scaleY: [1, 1.2, 1],
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 2 + i * 0.5,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                }}
              />
            ))}

            {/* Window to Paradise */}
            <motion.div
              className="absolute top-10 right-10 w-16 h-16 rounded-full bg-green-400/20 border border-green-300/50"
              animate={{
                opacity: [0.4, 0.8, 0.4],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />
          </>
        ) : (
          <>
            {/* Fire/heat effects for disbeliever */}
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-6 bg-red-500/50"
                style={{
                  bottom: "20%",
                  left: `${30 + i * 10}%`,
                  transformOrigin: "bottom",
                }}
                animate={{
                  height: [6, 20, 6],
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 1 + i * 0.3,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                }}
              />
            ))}

            {/* Window to Hell */}
            <motion.div
              className="absolute top-10 right-10 w-16 h-16 rounded-full bg-red-600/30 border border-red-500/50"
              animate={{
                opacity: [0.4, 0.8, 0.4],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            />
          </>
        )}

        {/* Text labels */}
        <div className="absolute bottom-2 left-0 right-0 text-center text-xs text-amber-300">
          {isBeliever ? "Expanded and Illuminated" : "Constricted and Dark"}
        </div>
      </div>
    )
  }

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700 pt-4">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-amber-500">Life in the Grave (Qabr)</CardTitle>
        <CardDescription className="text-slate-300">
          Explore the Islamic understanding of what happens in the grave after burial
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 relative">
        <Tabs defaultValue="believer" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 bg-slate-700 mb-4">
            <TabsTrigger value="believer" className="data-[state=active]:bg-green-700 data-[state=active]:text-white">
              Believer's Experience
            </TabsTrigger>
            <TabsTrigger value="disbeliever" className="data-[state=active]:bg-red-800 data-[state=active]:text-white">
              Disbeliever's Experience
            </TabsTrigger>
          </TabsList>

          <div className="relative">
            <TabsContent value="believer" className="mt-0">
              <GraveVisualization type="believer" />
            </TabsContent>

            <TabsContent value="disbeliever" className="mt-0">
              <GraveVisualization type="disbeliever" />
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
                  <p>Click on the icons to learn more about life in the grave</p>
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
          <h3 className="font-semibold text-amber-400 mb-2">Continue Your Journey</h3>
          <p className="text-sm text-slate-300">
            Explore the topics above to learn about the Islamic understanding of life in the grave. This knowledge will
            help you answer the questions in the upcoming stages and guide your journey through the afterlife.
          </p>
          <p className="text-sm text-slate-300 mt-2">
            The grave is a crucial stage in the afterlife journey. How you lived your life determines how you will
            experience this stage, which lasts from death until the Day of Resurrection.
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between">
        <div className="text-sm text-slate-400">
          {hasExplored
            ? "You've explored some topics. Ready to continue?"
            : "Explore the topics by clicking on the icons to learn about life in the grave"}
        </div>
        <Button onClick={onContinue} className="bg-amber-600 hover:bg-amber-700 text-white" disabled={!hasExplored}>
          Continue to Questions <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
