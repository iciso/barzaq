import type { StageInfo } from "./types"

export const afterlifeStages: StageInfo[] = [
  {
    id: "death",
    title: "Sakaratul Mawt (Moment of Death)",
    description: "The moment when the soul leaves the body",
    longDescription:
      "The Quran describes the throes of death, the taking of souls, and the different greetings described for the righteous and those who rejected faith. This stage stays close to the cited verses and authentic reports, and does not use physical signs or personal circumstances to judge any individual's spiritual state.",
    quoteText: "And the intoxication of death will bring the truth; that is what you were trying to avoid.",
    quoteSource: "Quran 50:19",
    icon: "Heart", // Representing life ending
  },
  {
    id: "soul_journey",
    title: "Journey of the Soul",
    description: "What revelation tells us—and what remains unseen",
    longDescription:
      "This stage explores the Barzakh between death and resurrection, the Quranic references to the records of the righteous and the wicked, and the special status described for martyrs. It also examines the specific report that a deceased person hears departing footsteps after burial. Islamic teaching does not permit us to turn these texts into unsupported claims about every soul's location, awareness, or communication with the living.",
    quoteText: "And behind them is a barrier (Barzakh) until the day they are resurrected.",
    quoteSource: "Quran 23:100",
    icon: "Wind", // A restrained symbol for the unseen journey
  },
  {
    id: "questioning",
    title: "Questioning in the Grave",
    description: "The questioning by the angels Munkar and Nakir",
    longDescription:
      "After burial, two angels named Munkar and Nakir visit the deceased to question them about their faith. They ask about one's Lord, religion, and the Prophet Muhammad (PBUH). The believer answers correctly and is granted comfort, while the disbeliever cannot answer and faces distress.",
    quoteText: "Allah keeps firm those who believe, with the firm word, in worldly life and in the Hereafter.",
    quoteSource: "Quran 14:27",
    icon: "HelpCircle", // Representing questioning
  },
  {
    id: "barzakh",
    title: "Life in Barzakh",
    description: "The intermediate state between death and resurrection",
    longDescription:
      "Barzakh is the period between death and resurrection where souls exist in a state different from both worldly life and the afterlife. The righteous experience a preview of Paradise's pleasures, while the sinful experience a preview of Hellfire's punishment.",
    quoteText: "And behind them is a barrier (barzakh) until the Day they are resurrected.",
    quoteSource: "Quran 23:100",
    icon: "Hourglass", // Representing waiting period
  },
  {
    id: "signs",
    title: "Signs of the Hour",
    description: "The major and minor signs before the Day of Judgment",
    longDescription:
      "Before the Day of Resurrection, there will be major and minor signs. Minor signs include moral decay and social changes, while major signs include the appearance of the Dajjal (Antichrist), the return of Prophet Isa (Jesus), and natural disasters.",
    quoteText:
      "Do they await except that the angels should come to them or your Lord should come or that there come some signs of your Lord?",
    quoteSource: "Quran 6:158",
    icon: "AlertTriangle", // Representing warning signs
  },
  {
    id: "resurrection",
    title: "Yawm al-Qiyamah (Day of Resurrection)",
    description: "The day when all souls will be resurrected",
    longDescription:
      "On this day, the Angel Israfil will blow the Trumpet, and all souls will be resurrected in their physical bodies. People will rise from their graves to face judgment, a day described as lasting 50,000 years by worldly measure.",
    quoteText:
      "And the Horn will be blown, and whoever is in the heavens and whoever is on the earth will fall dead except whom Allah wills. Then it will be blown again, and at once they will be standing, looking on.",
    quoteSource: "Quran 39:68",
    icon: "Sunrise", // Representing rising/resurrection
  },
  {
    id: "judgment",
    title: "The Judgment",
    description: "The weighing of deeds and crossing of the Sirat",
    longDescription:
      "Each person's deeds will be weighed on the Scales (Mizan), and they will receive their book of deeds in either their right or left hand. People will also cross the Sirat, a bridge over Hellfire, the ease of crossing depending on one's deeds.",
    quoteText:
      "And We place the scales of justice for the Day of Resurrection, so no soul will be treated unjustly at all. And if there is [even] the weight of a mustard seed, We will bring it forth. And sufficient are We as accountant.",
    quoteSource: "Quran 21:47",
    icon: "Scale", // Representing weighing of deeds
  },
  {
    id: "destination",
    title: "Final Destination",
    description: "Eternal abode in either Jannah (Paradise) or Jahannam (Hellfire)",
    longDescription:
      "Based on the judgment, people will enter either Jannah (Paradise) or Jahannam (Hellfire). Jannah is described as having gardens beneath which rivers flow, while Jahannam is described as a place of severe punishment for those who rejected faith and committed evil.",
    quoteText:
      "Indeed, those who have believed and done righteous deeds - they will have the Gardens of Paradise as a lodging, Wherein they abide eternally. They will not desire from it any transfer.",
    quoteSource: "Quran 18:107-108",
    icon: "Map", // Representing final destination
  },
]
