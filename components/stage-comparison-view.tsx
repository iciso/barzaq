"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, ArrowLeft, BookOpen, Quote } from "lucide-react"
import type { AfterlifeStage } from "@/lib/types"
import { ImanOMeter } from "@/components/iman-o-meter"

interface StageComparisonViewProps {
  stage: AfterlifeStage
  onContinue: () => void
  onBack: () => void
  imanPercentage: number
}

interface QuoteType {
  text: string
  arabic?: string
  source: string
}

// Content for each stage of the afterlife journey
const stageContent = {
  death: {
    title: "Sakaratul Mawt (Moment of Death)",
    description: "The moment when the soul leaves the body",
    believer: {
      experience:
        "For the believer, death is eased by Allah's mercy. The soul comes out easily like a drop of water flowing from a water skin.",
      angels:
        "Angels of mercy with bright faces come with white shrouds and good news of Allah's pleasure and Paradise.",
      soul: "The soul is gently drawn out and then wrapped in fragrant shrouds from Paradise.",
      aftermath: "The soul is carried upward through the heavens, where it is welcomed by other souls and angels.",
      quotes: [
        {
          text: "Those whose lives the angels take while they are in a pious state, saying to them: Peace be upon you, enter Paradise for what you used to do.",
          arabic: "الَّذِينَ تَتَوَفَّاهُمُ الْمَلَائِكَةُ طَيِّبِينَ ۙ يَقُولُونَ سَلَامٌ عَلَيْكُمُ ادْخُلُوا الْجَنَّةَ بِمَا كُنتُمْ تَعْمَلُونَ",
          source: "Quran 16:32",
        },
        {
          text: "When the believer is about to depart from this world, angels with faces as bright as the sun descend... Then the Angel of Death comes and sits at his head and says, 'O good soul, come out to forgiveness and pleasure from Allah!'",
          arabic:
            "إذا حضر المؤمن أتته ملائكة الرحمة بحريرة بيضاء فيقولون: اخرجي راضية مرضيا عنك إلى روح الله وريحان ورب غير غضبان",
          source: "Narrated in Musnad Ahmad and Abu Dawud",
        },
      ],
    },
    disbeliever: {
      experience: "For the disbeliever, death is extremely painful and difficult. The soul resists leaving the body.",
      angels:
        "Angels with severe faces come with rough cloths from Hell and bring news of Allah's anger and punishment.",
      soul: "The soul is extracted harshly, like a thorny branch being pulled through wet wool, tearing at the body.",
      aftermath:
        "The soul is wrapped in coarse cloths and carried upward, but the gates of heaven are not opened for it, and it is cast down.",
      quotes: [
        {
          text: "And if you could see when the angels take the souls of those who disbelieved, striking their faces and their backs and [saying], 'Taste the punishment of the Burning Fire.'",
          arabic: "وَلَوْ تَرَىٰ إِذْ يَتَوَفَّى الَّذِينَ كَفَرُوا ۙ الْمَلَائِكَةُ يَضْرِبُونَ وُجُوهَهُمْ وَأَدْبَارَهُمْ وَذُوقُوا عَذَابَ الْحَرِيقِ",
          source: "Quran 8:50",
        },
        {
          text: "How [will it be] then, when the angels take them in death, striking their faces and their backs?",
          arabic: "فَكَيْفَ إِذَا تَوَفَّتْهُمُ الْمَلَائِكَةُ يَضْرِبُونَ وُجُوهَهُمْ وَأَدْبَارَهُمْ",
          source: "Quran 47:27",
        },
      ],
    },
  },
  soul_journey: {
    title: "Journey of the Soul",
    description: "The soul's journey after leaving the body",
    believer: {
      experience: "The believer's soul is carried upward with honor and respect by the angels.",
      angels:
        "Angels treat the soul with honor, wrapping it in a shroud from Paradise and carrying it with sweet fragrance.",
      soul: "The soul passes through the heavens, with each gate opening for it, and other souls and angels greeting it with joy.",
      aftermath:
        "The soul is shown its place in Paradise and then returns to witness its funeral and burial with contentment.",
      quotes: [
        {
          text: "The Prophet (PBUH) said: 'When the believer's soul is taken, it is received by two angels who take it up (to heaven), and those in heaven say: A good soul that has come from the earth. May Allah bless you and the body you used to inhabit.'",
          source: "Sahih Muslim",
        },
        {
          text: "Indeed, those who have said, 'Our Lord is Allah' and then remained on a right course - the angels will descend upon them, [saying], 'Do not fear and do not grieve but receive good tidings of Paradise, which you were promised.'",
          arabic:
            "إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا وَأَبْشِرُوا بِالْجَنَّةِ الَّتِي كُنتُمْ تُوعَدُونَ",
          source: "Quran 41:30",
        },
      ],
    },
    disbeliever: {
      experience: "The disbeliever's soul is carried upward with harshness and contempt by the angels.",
      angels: "Angels treat the soul harshly, wrapping it in coarse cloth with a foul odor.",
      soul: "The soul is denied entry at each gate of heaven, and Allah commands that its record be placed in Sijjin (a place for evil souls).",
      aftermath:
        "The soul is shown its place in Hellfire and then returns to witness its funeral and burial with regret and fear.",
      quotes: [
        {
          text: "The Prophet (PBUH) said regarding the disbeliever's soul: 'It is wrapped in a rough sackcloth... and when it is taken up to heaven, the gates are not opened for it, and Allah says: 'Record his book in Sijjin (a place for evil souls).'",
          source: "Narrated in various hadith collections",
        },
        {
          text: "And for those who disbelieved in their Lord is the punishment of Hell, and wretched is the destination.",
          arabic: "وَلِلَّذِينَ كَفَرُوا بِرَبِّهِمْ عَذَابُ جَهَنَّمَ ۖ وَبِئْسَ الْمَصِيرُ",
          source: "Quran 67:6",
        },
      ],
    },
  },
  questioning: {
    title: "Questioning in the Grave",
    description: "The questioning by the angels Munkar and Nakir",
    believer: {
      experience: "The believer sits up easily and answers the questions with confidence and certainty.",
      angels:
        "Munkar and Nakir question the believer, who responds correctly about their Lord (Allah), religion (Islam), and Prophet (Muhammad).",
      soul: "After answering correctly, the believer is shown their place in Paradise and the grave becomes spacious and comfortable.",
      aftermath:
        "The grave expands as far as the eye can see, is filled with light, and becomes like a garden from Paradise.",
      quotes: [
        {
          text: "Allah keeps firm those who believe, with the firm word, in worldly life and in the Hereafter.",
          arabic: "يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ",
          source: "Quran 14:27",
        },
        {
          text: "The Prophet (PBUH) said: 'When a believer answers correctly, his grave is expanded for him to the extent of seventy cubits, and it is illuminated for him.'",
          source: "Narrated in various hadith collections",
        },
      ],
    },
    disbeliever: {
      experience: "The disbeliever sits up in terror and confusion, unable to answer the questions correctly.",
      angels:
        "Munkar and Nakir question the disbeliever, who fails to identify their Lord, religion, or the Prophet Muhammad.",
      soul: "After failing to answer, the disbeliever is shown their place in Hellfire and begins to experience punishment.",
      aftermath:
        "The grave constricts until the ribs interlock (cross over each other), causing great distress and suffering.",
      quotes: [
        {
          text: "And whoever turns away from My remembrance - indeed, he will have a depressed [i.e., difficult] life.",
          arabic: "وَمَنْ أَعْرَضَ عَن ذِكْرِي فَإِنَّ لَهُ مَعِيشَةً ضَنكًا",
          source: "Quran 20:124",
        },
        {
          text: "The Prophet (PBUH) said regarding the disbeliever in the grave: 'His grave is compressed around him until his ribs are interlaced with each other.'",
          source: "Sahih al-Bukhari",
        },
      ],
    },
  },
  barzakh: {
    title: "Life in Barzakh",
    description: "The intermediate state between death and resurrection",
    believer: {
      experience: "The believer experiences a preview of Paradise's pleasures while in Barzakh.",
      angels: "Angels bring good news and comfort to the believer's soul throughout its stay in Barzakh.",
      soul: "The soul may visit its place in Paradise morning and evening, and may meet with other believing souls.",
      aftermath:
        "The time in Barzakh passes quickly and pleasantly for the believer, who awaits the Day of Resurrection with hope.",
      quotes: [
        {
          text: "And do not say about those who are killed in the way of Allah, 'They are dead.' Rather, they are alive, but you perceive [it] not.",
          arabic: "وَلَا تَقُولُوا لِمَن يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ ۚ بَلْ أَحْيَاءٌ وَلَٰكِن لَّا تَشْعُرُونَ",
          source: "Quran 2:154",
        },
        {
          text: "The Prophet (PBUH) said: 'The souls of the martyrs live in the bodies of green birds who have their nests in chandeliers hung from the throne of the Almighty.'",
          source: "Sahih Muslim",
        },
      ],
    },
    disbeliever: {
      experience: "The disbeliever experiences a preview of Hellfire's punishment while in Barzakh.",
      angels: "Angels of punishment bring torment to the disbeliever's soul throughout its stay in Barzakh.",
      soul: "The soul may visit its place in Hellfire morning and evening, experiencing dread and suffering.",
      aftermath:
        "The time in Barzakh feels long and agonizing for the disbeliever, who dreads the coming Day of Resurrection.",
      quotes: [
        {
          text: "The Fire; they are exposed to it morning and evening. And the Day the Hour appears [it will be said], 'Make the people of Pharaoh enter the severest punishment.'",
          arabic: "النَّارُ يُعْرَضُونَ عَلَيْهَا غُدُوًّا وَعَشِيًّا ۖ وَيَوْمَ تَقُومُ السَّاعَةُ أَدْخِلُوا آلَ فِرْعَوْنَ أَشَدَّ الْعَذَابِ",
          source: "Quran 40:46",
        },
        {
          text: "The Prophet (PBUH) said: 'When any one of you dies, he is shown his place morning and evening. If he is one of the people of Paradise, then among the people of Paradise, and if he is one of the people of Hell, then among the people of Hell. And it is said, 'This is your place until Allah resurrects you to it on the Day of Resurrection.''",
          source: "Sahih al-Bukhari and Sahih Muslim",
        },
      ],
    },
  },
  signs: {
    title: "Signs of the Hour",
    description: "The major and minor signs before the Day of Judgment",
    believer: {
      experience: "The believer recognizes the signs of the Hour and increases in faith and good deeds.",
      angels: "Angels support and strengthen believers during the difficult times of the signs of the Hour.",
      soul: "The believer's soul finds peace in the remembrance of Allah despite the chaos and trials.",
      aftermath: "Believers maintain their faith through the trials and are protected from much of the suffering.",
      quotes: [
        {
          text: "So when you see them (the signs), remember Allah much and ask for His forgiveness. Indeed, He is ever Accepting of repentance and Merciful.",
          source: "Hadith in Sunan Ibn Majah",
        },
        {
          text: "The Prophet (PBUH) said: 'Hasten to do good deeds before six things happen: the rising of the sun from the west, the smoke, the Dajjal, the beast, the specific (death) of one of you, or the general affair (the Day of Judgment).'",
          source: "Sahih Muslim",
        },
      ],
    },
    disbeliever: {
      experience: "The disbeliever either denies the signs or is overwhelmed with fear without turning to faith.",
      angels: "Angels withdraw their protection, leaving disbelievers more vulnerable to trials and suffering.",
      soul: "The disbeliever's soul experiences increasing anxiety and dread as the signs unfold.",
      aftermath: "Disbelievers suffer greatly during the trials and many die in a state of disbelief.",
      quotes: [
        {
          text: "Do they then await anything other than that the angels should come to them, or that your Lord should come, or that some of the signs of your Lord should come! The day that some of the signs of your Lord do come, no good will it do to a person to believe then, if he believed not before, nor earned good (by performing deeds of righteousness) through his faith.",
          arabic:
            "هَلْ يَنظُرُونَ إِلَّا أَن تَأْتِيَهُمُ الْمَلَائِكَةُ أَوْ يَأْتِي رَبُّكَ أَوْ يَأْتِي بَعْضُ آيَاتِ رَبِّكَ ۗ يَوْمَ يَأْتِي بَعْضُ آيَاتِ رَبِّكَ لَا يَنفَعُ نَفْسًا إِيمَانُهَا لَمْ تَكُنْ آمَنَتْ مِن قَبْلُ أَوْ كَسَبَتْ فِي إِيمَانِهَا خَيْرًا",
          source: "Quran 6:158",
        },
        {
          text: "And when they saw Our punishment, they said, 'We believe in Allah alone and disbelieve in that which we used to associate with Him.' But never did their faith benefit them once they saw Our punishment.",
          arabic:
            "فَلَمَّا رَأَوْا بَأْسَنَا قَالُوا آمَنَّا بِاللَّهِ وَحْدَهُ وَكَفَرْنَا بِمَا كُنَّا بِهِ مُشْرِكِينَ ۝ فَلَمْ يَكُ يَنفَعُهُمْ إِيمَانُهُمْ لَمَّا رَأَوْا بَأْسَنَا ۖ سُنَّتَ اللَّهِ الَّتِي قَدْ خَلَتْ فِي عِبَادِهِ ۖ وَخَسِرَ هُنَالِكَ الْكَافِرُونَ",
          source: "Quran 40:84-85",
        },
      ],
    },
  },
  resurrection: {
    title: "Yawm al-Qiyamah (Day of Resurrection)",
    description: "The day when all souls will be resurrected",
    believer: {
      experience: "The believer is resurrected in a state of honor, with a radiant face and a light that guides them.",
      angels: "Angels greet believers with good news and guide them through the events of the Day.",
      soul: "The soul is reunited with its body in a perfect form, at the age of 33, full of vigor and without defects.",
      aftermath:
        "Believers are protected from the worst hardships of the Day, with some receiving shade under Allah's Throne.",
      quotes: [
        {
          text: "[Some] faces, that Day, will be radiant, looking at their Lord.",
          arabic: "وُجُوهٌ يَوْمَئِذٍ نَّاضِرَةٌ ۝ إِلَىٰ رَبِّهَا نَاظِرَةٌ",
          source: "Quran 75:22-23",
        },
        {
          text: "The Prophet (PBUH) said: 'The people will be gathered on the Day of Resurrection barefooted, naked, and uncircumcised.' Then he recited: 'As We began the first creation, We will repeat it. [That is] a promise binding upon Us. Indeed, We will do it.' (Quran 21:104)",
          arabic: "كَمَا بَدَأْنَا أَوَّلَ خَلْقٍ نُّعِيدُهُ ۚ وَعْدًا عَلَيْنَا ۚ إِنَّا كُنَّا فَاعِلِينَ",
          source: "Sahih al-Bukhari 3349",
        },
      ],
    },
    disbeliever: {
      experience: "The disbeliever is resurrected in a state of humiliation, with a darkened face and in terror.",
      angels: "Angels drive disbelievers harshly to the gathering place with no comfort or guidance.",
      soul: "The soul is reunited with its body in a form that reflects its inner corruption and sins.",
      aftermath: "Disbelievers suffer intensely from the heat and terror of the Day, with no protection or relief.",
      quotes: [
        {
          text: "And We will gather them on the Day of Resurrection [fallen] on their faces - blind, dumb and deaf.",
          arabic: "وَنَحْشُرُهُمْ يَوْمَ الْقِيَامَةِ عَلَىٰ وُجُوهِهِمْ عُمْيًا وَبُكْمًا وَصُمًّا",
          source: "Quran 17:97",
        },
        {
          text: "The Day they come out from the graves rapidly as if they were racing to a goal, Their eyes humbled, humiliation will cover them. That is the Day which they had been promised.",
          arabic:
            "يَوْمَ يَخْرُجُونَ مِنَ الْأَجْدَاثِ سِرَاعًا كَأَنَّهُمْ إِلَىٰ نُصُبٍ يُوفِضُونَ ۝ خَاشِعَةً أَبْصَارُهُمْ تَرْهَقُهُمْ ذِلَّةٌ ۚ ذَٰلِكَ الْيَوْمُ الَّذِي كَانُوا يُوعَدُونَ",
          source: "Quran 70:43-44",
        },
      ],
    },
  },
  judgment: {
    title: "The Judgment",
    description: "The weighing of deeds and crossing of the Sirat",
    believer: {
      experience: "The believer receives their book of deeds in their right hand, a sign of success.",
      angels: "Angels testify to the good deeds of believers and bring forward witnesses in their favor.",
      soul: "The soul feels joy and relief as its good deeds outweigh its sins on the Scales (Mizan).",
      aftermath:
        "Believers cross the Sirat (bridge over Hellfire) with ease, some like lightning, others like the wind or galloping horses, according to their deeds.",
      quotes: [
        {
          text: "Then as for he who is given his record in his right hand, He will be judged with an easy account, And return to his people in happiness.",
          arabic: "فَأَمَّا مَنْ أُوتِيَ كِتَابَهُ بِيَمِينِهِ ۝ فَسَوْفَ يُحَاسَبُ حِسَابًا يَسِيرًا ۝ وَيَنقَلِبُ إِلَىٰ أَهْلِهِ مَسْرُورًا",
          source: "Quran 84:7-9",
        },
        {
          text: "And We place the scales of justice for the Day of Resurrection, so no soul will be treated unjustly at all. And if there is [even] the weight of a mustard seed, We will bring it forth. And sufficient are We as accountant.",
          arabic:
            "وَنَضَعُ الْمَوَازِينَ الْقِسْطَ لِيَوْمِ الْقِيَامَةِ فَلَا تُظْلَمُ نَفْسٌ شَيْئًا ۖ وَإِن كَانَ مِثْقَالَ حَبَّةٍ مِّنْ خَرْدَلٍ أَتَيْنَا بِهَا ۗ وَكَفَىٰ بِنَا حَاسِبِينَ",
          source: "Quran 21:47",
        },
      ],
    },
    disbeliever: {
      experience:
        "The disbeliever receives their book of deeds in their left hand or behind their back, a sign of failure.",
      angels: "Angels testify to the evil deeds of disbelievers, and their own limbs bear witness against them.",
      soul: "The soul feels despair as its sins outweigh its good deeds on the Scales (Mizan).",
      aftermath: "Disbelievers struggle to cross the Sirat, slipping and falling into Hellfire below.",
      quotes: [
        {
          text: "But as for he who is given his record in his left hand, he will say, 'Oh, I wish I had not been given my record, And had not known what is my account.'",
          arabic: "وَأَمَّا مَنْ أُوتِيَ كِتَابَهُ بِشِمَالِهِ فَيَقُولُ يَا لَيْتَنِي لَمْ أُوتَ كِتَابِيَهْ ۝ وَلَمْ أَدْرِ مَا حِسَابِيَهْ",
          source: "Quran 69:25-26",
        },
        {
          text: "On the Day when their tongues, their hands, and their feet will bear witness against them as to what they used to do.",
          arabic: "يَوْمَ تَشْهَدُ عَلَيْهِمْ أَلْسِنَتُهُمْ وَأَيْدِيهِمْ وَأَرْجُلُهُم بِمَا كَانُوا يَعْمَلُونَ",
          source: "Quran 24:24",
        },
      ],
    },
  },
  destination: {
    title: "Final Destination",
    description: "Eternal abode in either Jannah (Paradise) or Jahannam (Hellfire)",
    believer: {
      experience: "The believer enters Paradise through one of its eight gates, according to their deeds.",
      angels: "Angels welcome believers to Paradise with greetings of peace and congratulations.",
      soul: "The soul experiences perfect happiness, with no fatigue, hardship, or negative emotions.",
      aftermath:
        "Believers dwell eternally in Paradise, enjoying its rivers, fruits, palaces, and companions, with the greatest blessing being the vision of Allah.",
      quotes: [
        {
          text: "Indeed, those who have believed and done righteous deeds - they will have the Gardens of Paradise as a lodging, Wherein they abide eternally. They will not desire from it any transfer.",
          arabic: "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ كَانَتْ لَهُمْ جَنَّاتُ الْفِرْدَوْسِ نُزُلًا ۝ خَالِدِينَ فِيهَا لَا يَبْغُونَ عَنْهَا حِوَلًا",
          source: "Quran 18:107-108",
        },
        {
          text: "And those who feared their Lord will be led to Paradise in groups until, when they reach it while its gates have been opened and its keepers say, 'Peace be upon you; you have become pure; so enter it to abide eternally therein.'",
          arabic:
            "وَسِيقَ الَّذِينَ اتَّقَوْا رَبَّهُمْ إِلَى الْجَنَّةِ زُمَرًا ۖ حَتَّىٰ إِذَا جَاءُوهَا وَفُتِحَتْ أَبْوَابُهَا وَقَالَ لَهُمْ خَزَنَتُهَا سَلَامٌ عَلَيْكُمْ طِبْتُمْ فَادْخُلُوهَا خَالِدِينَ",
          source: "Quran 39:73",
        },
      ],
    },
    disbeliever: {
      experience: "The disbeliever is dragged to Hellfire and thrown in through one of its seven gates.",
      angels: "The angels of Hell (Zabaniyah) receive disbelievers harshly and administer their punishment.",
      soul: "The soul experiences intense suffering from the fire, boiling water, and various forms of punishment.",
      aftermath:
        "Disbelievers remain in Hellfire eternally (if they died in disbelief), with their skin being replaced each time it is burned so they can continue to feel the punishment.",
      quotes: [
        {
          text: "Indeed, those who disbelieve in Our verses - We will drive them into a Fire. Every time their skins are roasted through We will replace them with other skins so they may taste the punishment.",
          arabic: "إِنَّ الَّذِينَ كَفَرُوا بِآيَاتِنَا سَوْفَ نُصْلِيهِمْ نَارًا كُلَّمَا نَضِجَتْ جُلُودُهُم بَدَّلْنَاهُمْ جُلُودًا غَيْرَهَا لِيَذُوقُوا الْعَذَابَ",
          source: "Quran 4:56",
        },
        {
          text: "And for those who disbelieved will be the fire of Hell. [Death] is not decreed for them so they may die, nor will its torment be lightened for them. Thus do we recompense every ungrateful one.",
          arabic: "وَالَّذِينَ كَفَرُوا لَهُمْ نَارُ جَهَنَّمَ لَا يُقْضَىٰ عَلَيْهِمْ فَيَمُوتُوا وَلَا يُخَفَّفُ عَنْهُم مِّنْ عَذَابِهَا ۚ كَذَٰلِكَ نَجْزِي كُلَّ كَفُورٍ",
          source: "Quran 35:36",
        },
      ],
    },
  },
}

export function StageComparisonView({ stage, onContinue, onBack, imanPercentage = 50 }: StageComparisonViewProps) {
  const [activeTab, setActiveTab] = useState<string>("side-by-side")
  const content = stageContent[stage]

  return (
    <Card className="w-full bg-slate-800 text-white border-slate-700">
      <CardHeader className="text-center px-4 sm:px-8 md:px-16">
        <CardTitle className="text-xl sm:text-2xl font-bold text-amber-500">
          {content.title}:
          <br />
          Believer vs. Disbeliever
        </CardTitle>
        <CardDescription className="text-slate-300 text-sm sm:text-base">
          Compare the experiences of believers and disbelievers during {content.description.toLowerCase()}
        </CardDescription>

        {/* Iman-o-meter */}
        <div className="mt-4 mx-auto">
          <ImanOMeter percentage={imanPercentage} size="md" />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <Tabs defaultValue="side-by-side" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 bg-slate-700 mb-4">
            <TabsTrigger
              value="side-by-side"
              className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-xs sm:text-sm px-1 sm:px-2"
            >
              <span className="hidden sm:inline">Side by Side</span>
              <span className="sm:hidden">Compare</span>
            </TabsTrigger>
            <TabsTrigger
              value="believer"
              className="data-[state=active]:bg-blue-700 data-[state=active]:text-white text-xs sm:text-sm px-1 sm:px-2"
            >
              <span className="hidden sm:inline">Believer's Experience</span>
              <span className="sm:hidden">Believer</span>
            </TabsTrigger>
            <TabsTrigger
              value="disbeliever"
              className="data-[state=active]:bg-red-800 data-[state=active]:text-white text-xs sm:text-sm px-1 sm:px-2"
            >
              <span className="hidden sm:inline">Disbeliever's Experience</span>
              <span className="sm:hidden">Disbeliever</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="side-by-side" className="mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Believer Column */}
              <div className="space-y-4">
                <div className="bg-blue-900/30 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-400 mb-2">Believer's Experience</h3>
                  <p className="text-sm text-slate-300">{content.believer.experience}</p>
                </div>

                <div className="bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-400 mb-1">Angels</h4>
                  <p className="text-sm text-slate-300">{content.believer.angels}</p>
                </div>

                <div className="bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-400 mb-1">Soul</h4>
                  <p className="text-sm text-slate-300">{content.believer.soul}</p>
                </div>

                <div className="bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-400 mb-1">Aftermath</h4>
                  <p className="text-sm text-slate-300">{content.believer.aftermath}</p>
                </div>
              </div>

              {/* Disbeliever Column */}
              <div className="space-y-4">
                <div className="bg-red-900/30 p-4 rounded-lg">
                  <h3 className="font-semibold text-red-400 mb-2">Disbeliever's Experience</h3>
                  <p className="text-sm text-slate-300">{content.disbeliever.experience}</p>
                </div>

                <div className="bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-red-400 mb-1">Angels</h4>
                  <p className="text-sm text-slate-300">{content.disbeliever.angels}</p>
                </div>

                <div className="bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-red-400 mb-1">Soul</h4>
                  <p className="text-sm text-slate-300">{content.disbeliever.soul}</p>
                </div>

                <div className="bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-red-400 mb-1">Aftermath</h4>
                  <p className="text-sm text-slate-300">{content.disbeliever.aftermath}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-slate-700 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Quote className="h-5 w-5 text-amber-500" />
                <h3 className="font-semibold text-amber-500">Quranic References & Hadith</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3">
                  {content.believer.quotes.map((quote, index) => (
                    <div key={index} className="pl-4 border-l-4 border-amber-500/50 py-2">
                      {quote.arabic && (
                        <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
                          {quote.arabic}
                        </p>
                      )}
                      <p className="text-xs italic mt-2">"{quote.text}"</p>
                      <p className="text-slate-400 mt-1">— {quote.source}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {content.disbeliever.quotes.map((quote, index) => (
                    <div key={index} className="pl-4 border-l-4 border-amber-500/50 py-2">
                      {quote.arabic && (
                        <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
                          {quote.arabic}
                        </p>
                      )}
                      <p className="text-xs italic mt-2">"{quote.text}"</p>
                      <p className="text-slate-400 mt-1">— {quote.source}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="believer" className="mt-0">
            <div className="space-y-4">
              <div className="bg-blue-900/30 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-400 mb-2">Believer's Experience</h3>
                <p className="text-slate-300">{content.believer.experience}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-400 mb-2">Angels</h4>
                  <p className="text-sm text-slate-300">{content.believer.angels}</p>
                </div>

                <div className="bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-400 mb-2">Soul</h4>
                  <p className="text-sm text-slate-300">{content.believer.soul}</p>
                </div>

                <div className="bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-400 mb-2">Aftermath</h4>
                  <p className="text-sm text-slate-300">{content.believer.aftermath}</p>
                </div>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="h-5 w-5 text-amber-500" />
                  <h3 className="font-semibold text-amber-500">Quranic References & Hadith</h3>
                </div>
                <div className="space-y-4">
                  {content.believer.quotes.map((quote, index) => (
                    <div key={index} className="pl-4 border-l-4 border-amber-500/50 py-2">
                      {quote.arabic && (
                        <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
                          {quote.arabic}
                        </p>
                      )}
                      <p className="text-sm italic mt-2">"{quote.text}"</p>
                      <p className="text-slate-400 mt-1">— {quote.source}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="disbeliever" className="mt-0">
            <div className="space-y-4">
              <div className="bg-red-900/30 p-4 rounded-lg">
                <h3 className="font-semibold text-red-400 mb-2">Disbeliever's Experience</h3>
                <p className="text-slate-300">{content.disbeliever.experience}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-red-400 mb-2">Angels</h4>
                  <p className="text-sm text-slate-300">{content.disbeliever.angels}</p>
                </div>

                <div className="bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-red-400 mb-2">Soul</h4>
                  <p className="text-sm text-slate-300">{content.disbeliever.soul}</p>
                </div>

                <div className="bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-medium text-red-400 mb-2">Aftermath</h4>
                  <p className="text-sm text-slate-300">{content.disbeliever.aftermath}</p>
                </div>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="h-5 w-5 text-amber-500" />
                  <h3 className="font-semibold text-amber-500">Quranic References & Hadith</h3>
                </div>
                <div className="space-y-4">
                  {content.disbeliever.quotes.map((quote, index) => (
                    <div key={index} className="pl-4 border-l-4 border-amber-500/50 py-2">
                      {quote.arabic && (
                        <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
                          {quote.arabic}
                        </p>
                      )}
                      <p className="text-sm italic mt-2">"{quote.text}"</p>
                      <p className="text-slate-400 mt-1">— {quote.source}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="bg-slate-700/50 p-4 rounded-md">
          <h3 className="font-semibold text-amber-400 mb-2">Reflection</h3>
          <p className="text-sm text-slate-300">
            The stark contrast between the experiences of believers and disbelievers serves as a powerful reminder of
            the consequences of our choices in this life. Islam teaches that our faith and deeds determine how we will
            experience each stage of the afterlife journey.
          </p>
          <div className="pl-4 border-l-4 border-amber-500/50 my-4">
            <p className="text-right font-arabic text-base text-amber-300/80 leading-relaxed" dir="rtl">
              فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۝ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ
            </p>
            <p className="text-sm italic mt-2">
              "So whoever does an atom's weight of good will see it, and whoever does an atom's weight of evil will see
              it." — Quran 99:7-8
            </p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onBack} className="text-slate-300">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Button onClick={onContinue} className="bg-amber-600 hover:bg-amber-700 text-white">
          Continue <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
