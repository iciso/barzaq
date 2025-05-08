"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { ImanOMeter } from "./iman-o-meter"
import { SakaratulMawtScene } from "./sakaratul-mawt-scene"

interface StageComparisonViewProps {
  stage: string
  onContinue: () => void
  onBack: () => void
  imanPercentage: number
}

export function StageComparisonView({ stage, onContinue, onBack, imanPercentage }: StageComparisonViewProps) {
  const [activeTab, setActiveTab] = useState<string>("believer")

  // Content for each stage and experience type
  const stageContent = {
    death: {
      title: "Death Experience Comparison",
      believer: {
        title: "For the Believer",
        description: "The believer's experience of death is characterized by mercy and ease.",
        content: (
          <div className="space-y-4 text-slate-200">
            <p>
              For the believer who lived a life of faith and righteousness, death comes as a relief from the trials of
              this world. The Prophet Muhammad ﷺ described it as being "like the pain of a sting that is quickly
              relieved by the joy of seeing Allah's pleasure."
            </p>

            <div className="pl-4 border-l-4 border-green-500/50 my-4">
              <p className="text-right font-arabic text-base text-green-300/80 leading-relaxed" dir="rtl">
                الَّذِينَ تَتَوَفَّاهُمُ الْمَلَائِكَةُ طَيِّبِينَ ۙ يَقُولُونَ سَلَامٌ عَلَيْكُمُ ادْخُلُوا الْجَنَّةَ بِمَا كُنتُمْ تَعْمَلُونَ
              </p>
              <p className="text-sm italic mt-2">
                "Those whose lives the angels take while they are in a pious state, saying to them: Peace be upon you,
                enter Paradise for what you used to do."
                <br />— Quran 16:32
              </p>
            </div>

            <h3 className="text-lg font-semibold text-green-400">Key Aspects of the Believer's Death:</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Angels of mercy come with white shrouds and good news</li>
              <li>The soul comes out easily, like a hair being pulled from dough</li>
              <li>The believer may see glimpses of Paradise before death</li>
              <li>The soul is addressed with respect and gentleness</li>
              <li>The believer's last words are often the testimony of faith</li>
              <li>A fragrant breeze accompanies the departure of the soul</li>
            </ul>

            <p>
              The Prophet ﷺ said: "When the believer is about to depart from this world, angels with faces as bright as
              the sun descend... Then the Angel of Death comes and sits at his head and says, 'O good soul, come out to
              forgiveness and pleasure from Allah!'"
            </p>
          </div>
        ),
      },
      disbeliever: {
        title: "For the Disbeliever",
        description: "The disbeliever's experience of death is characterized by difficulty and distress.",
        content: (
          <div className="space-y-4 text-slate-200">
            <p>
              For the disbeliever who rejected faith and lived without regard for divine guidance, death comes as a
              harsh reality. The Prophet Muhammad ﷺ described it as being "like a thorny branch being pulled through wet
              wool, tearing the veins and nerves."
            </p>

            <div className="pl-4 border-l-4 border-red-500/50 my-4">
              <p className="text-right font-arabic text-base text-red-300/80 leading-relaxed" dir="rtl">
                وَلَوْ تَرَىٰ إِذْ يَتَوَفَّى الَّذِينَ كَفَرُوا ۙ الْمَلَائِكَةُ يَضْرِبُونَ وُجُوهَهُمْ وَأَدْبَارَهُمْ وَذُوقُوا عَذَابَ الْحَرِيقِ
              </p>
              <p className="text-sm italic mt-2">
                "And if you could see when the angels take the souls of those who disbelieved, striking their faces and
                their backs and [saying], 'Taste the punishment of the Burning Fire.'"
                <br />— Quran 8:50
              </p>
            </div>

            <h3 className="text-lg font-semibold text-red-400">Key Aspects of the Disbeliever's Death:</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Angels with severe faces come with coarse cloths from Hell</li>
              <li>The soul is extracted painfully and with resistance</li>
              <li>The disbeliever may see glimpses of Hell before death</li>
              <li>The soul is addressed harshly and with rebuke</li>
              <li>The disbeliever often dies in a state of regret or denial</li>
              <li>A foul odor may accompany the departure of the soul</li>
            </ul>

            <p>
              The Quran states: "Until, when death comes to one of them, he says, 'My Lord, send me back that I might do
              righteousness in that which I left behind.' No! It is only a word he is saying." (23:99-100)
            </p>
          </div>
        ),
      },
    },
    // Add content for other stages as needed
  }

  // Get content for current stage
  const currentStageContent = stageContent[stage as keyof typeof stageContent] || {
    title: "Stage Comparison",
    believer: {
      title: "Believer's Experience",
      description: "How the believer experiences this stage of the afterlife.",
      content: <p>Content for believer's experience in this stage.</p>,
    },
    disbeliever: {
      title: "Disbeliever's Experience",
      description: "How the disbeliever experiences this stage of the afterlife.",
      content: <p>Content for disbeliever's experience in this stage.</p>,
    },
  }

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-amber-500 text-center">{currentStageContent.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center mb-4">
          <ImanOMeter percentage={imanPercentage} showLabel={true} size="medium" />
        </div>

        <Tabs defaultValue="believer" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 bg-slate-700 mb-4">
            <TabsTrigger value="believer" className="data-[state=active]:bg-green-700 data-[state=active]:text-white">
              {currentStageContent.believer.title}
            </TabsTrigger>
            <TabsTrigger value="disbeliever" className="data-[state=active]:bg-red-800 data-[state=active]:text-white">
              {currentStageContent.disbeliever.title}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="believer" className="mt-0 space-y-4">
            <p className="text-slate-300">{currentStageContent.believer.description}</p>
            <SakaratulMawtScene state="believer" intensity="medium" interactive={false} />
            {currentStageContent.believer.content}
          </TabsContent>

          <TabsContent value="disbeliever" className="mt-0 space-y-4">
            <p className="text-slate-300">{currentStageContent.disbeliever.description}</p>
            <SakaratulMawtScene state="disbeliever" intensity="medium" interactive={false} />
            {currentStageContent.disbeliever.content}
          </TabsContent>
        </Tabs>

        <div className="bg-slate-700/50 p-4 rounded-md">
          <h3 className="font-semibold text-amber-400 mb-2">Your Journey</h3>
          <p className="text-sm text-slate-300">
            Your actions and beliefs in life determine which of these experiences you will face. The Quran and Hadith
            provide us with these descriptions as a mercy and warning, so we can prepare for this inevitable moment.
          </p>
          <p className="text-sm text-slate-300 mt-2">
            As you continue through this journey, your choices will influence your Iman score, which represents your
            spiritual state and determines your experience in each stage of the afterlife.
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button onClick={onBack} variant="outline" className="text-slate-300">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button onClick={onContinue} className="bg-amber-600 hover:bg-amber-700 text-white">
          Continue <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
