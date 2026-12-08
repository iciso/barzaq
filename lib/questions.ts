import type { Question } from "./types"
import { validateQuestionBank } from "./validate-question-bank"

export const questions: Question[] = [
  // Death Stage Questions
  {
    id: "question-001",
    evidenceStatus: "needs-review",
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
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-002",
    evidenceStatus: "needs-review",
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
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-003",
    evidenceStatus: "needs-review",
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
    category: "worship",
    points: 5,
  },
  {
    id: "question-004",
    evidenceStatus: "needs-review",
    text: "What does the Quran say happens to souls at the time of death?",
    options: [
      { value: "a", label: "They immediately enter Paradise or Hellfire" },
      { value: "b", label: "Allah takes the souls at the time of death and during sleep" },
      { value: "c", label: "They remain in the body until burial" },
      { value: "d", label: "They are immediately judged" },
    ],
    correctAnswer: "b",
    explanation:
      "The Quran states in Surah Az-Zumar (39:42): 'Allah takes the souls at the time of their death, and those that do not die [He takes] during their sleep.'",
    stage: "death",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-005",
    evidenceStatus: "needs-review",
    text: "What should a Muslim say when they are at the moment of death?",
    options: [
      { value: "shahada", label: "The testimony of faith (Shahada)" },
      { value: "salawat", label: "Prayers for the Prophet Muhammad (PBUH)" },
      { value: "istighfar", label: "Only asking for forgiveness (Istighfar)" },
      { value: "silence", label: "Remain silent in contemplation" },
    ],
    correctAnswer: "shahada",
    explanation:
      "Muslims are encouraged to say the testimony of faith (La ilaha illa Allah - There is no god but Allah) as their last words. The Prophet Muhammad (PBUH) advised that those whose last words are the testimony of faith will enter Paradise.",
    reference: "The Prophet (PBUH) said: 'He whose last words are La ilaha illa Allah will enter Paradise.'",
    source: "Abu Dawud and authenticated by Al-Albani",
    points: 5,
    category: "worship",
    stage: "death",
  },
  {
    id: "question-006",
    evidenceStatus: "needs-review",
    text: "What is the role of the Angel of Death (Malak al-Mawt) according to Islamic belief?",
    options: [
      { value: "take_soul", label: "To take the soul from the body at the appointed time" },
      { value: "judge", label: "To judge the person's deeds immediately" },
      { value: "punish", label: "To punish sinners at the moment of death" },
      { value: "guide", label: "To guide the soul to its final destination" },
    ],
    correctAnswer: "take_soul",
    explanation:
      "In Islamic belief, the Angel of Death (often referred to as Azrael, though this name is not mentioned in the Quran) is responsible for separating the soul from the body at the time appointed by Allah.",
    reference:
      "Allah says in the Quran: 'Say: The Angel of Death who has been entrusted with you will take your souls. Then to your Lord you will be returned.'",
    source: "Quran 32:11",
    points: 5,
    category: "knowledge",
    stage: "death",
  },
  {
    id: "question-007",
    evidenceStatus: "needs-review",
    text: "What is recommended for Muslims to do when in the presence of someone who is dying?",
    options: [
      { value: "shahada", label: "Encourage them to say the Shahada" },
      { value: "quran", label: "Recite Surah Yasin from the Quran" },
      { value: "face_qibla", label: "Turn them to face the Qibla (direction of prayer)" },
      { value: "all", label: "All of the above" },
    ],
    correctAnswer: "all",
    explanation:
      "When someone is dying, it is recommended to encourage them to say the Shahada (without insisting if they are in pain), recite Surah Yasin which is known as the 'heart of the Quran', and turn them to face the Qibla if possible.",
    reference:
      "The Prophet (PBUH) said: 'Prompt your dying ones to say, 'La ilaha illa Allah'.' He also said: 'Recite Yasin over your dying ones.'",
    source: "Sunan Abu Dawud, Sunan Ibn Majah",
    points: 5,
    category: "worship",
    stage: "death",
  },
  {
    id: "question-008",
    evidenceStatus: "needs-review",
    text: "What are the signs that death is approaching according to Islamic tradition?",
    options: [
      { value: "physical", label: "Physical signs like the sinking of temples and nose becoming pointy" },
      { value: "cold", label: "Coldness beginning in the extremities" },
      { value: "breathing", label: "Changes in breathing patterns" },
      { value: "all", label: "All of the above" },
    ],
    correctAnswer: "all",
    explanation:
      "Islamic tradition mentions several physical signs of approaching death, including the sinking of temples, the nose becoming pointy, the skin stretching, coldness beginning in the extremities and spreading, and changes in breathing patterns.",
    reference:
      "These signs are mentioned in various Islamic texts and are also recognized in medical literature as common signs of imminent death.",
    source: "Various Islamic scholarly works on death and dying",
    points: 5,
    category: "knowledge",
    stage: "death",
  },
  {
    id: "question-009",
    evidenceStatus: "needs-review",
    text: "What is the concept of 'Sakarat al-Mawt' in Islam?",
    options: [
      { value: "agony", label: "The agony or pangs of death" },
      { value: "judgment", label: "The immediate judgment after death" },
      { value: "celebration", label: "The celebration of entering the afterlife" },
      { value: "sleep", label: "A deep sleep before resurrection" },
    ],
    correctAnswer: "agony",
    explanation:
      "'Sakarat al-Mawt' refers to the agony or pangs of death - the difficult moments when the soul is leaving the body. The Quran mentions this state and indicates that it can be difficult even for the righteous.",
    reference:
      "Allah says in the Quran: 'And the intoxication (sakrat) of death will bring the truth; that is what you were trying to avoid.'",
    source: "Quran 50:19",
    points: 5,
    category: "knowledge",
    stage: "death",
  },
  {
    id: "question-010",
    evidenceStatus: "needs-review",
    text: "How does the experience of death differ for believers and non-believers according to Islamic teachings?",
    options: [
      {
        value: "different",
        label: "Believers experience ease while non-believers experience severe difficulty",
      },
      { value: "same", label: "Both experience the same level of difficulty" },
      { value: "random", label: "The experience is random and not based on faith" },
      { value: "painless", label: "Death is painless for everyone" },
    ],
    correctAnswer: "different",
    explanation:
      "According to Islamic teachings, believers experience death with relative ease, with angels coming to them with gentle faces and good news. Non-believers, however, experience severe difficulty, with angels coming with harsh faces and news of punishment.",
    reference:
      "The Prophet (PBUH) described how angels come to believers with white shrouds and good news, while they come to disbelievers with harsh faces and coarse cloth.",
    source: "Narrated in various hadith collections including those of Imam Ahmad",
    points: 5,
    category: "knowledge",
    stage: "death",
  },
  {
    id: "question-011",
    evidenceStatus: "needs-review",
    text: "What happens to a person's ability to repent at the moment of death?",
    options: [
      { value: "closed", label: "The door of repentance closes when one sees the signs of death" },
      { value: "open", label: "One can still repent until the soul reaches the throat" },
      { value: "always", label: "Repentance is always accepted even after death" },
      { value: "depends", label: "It depends on the severity of one's sins" },
    ],
    correctAnswer: "closed",
    explanation:
      "In Islamic belief, sincere repentance is accepted until one sees the signs of death or the 'death rattle' begins. At that point, the opportunity for repentance ends, as mentioned in the Quran.",
    reference:
      "Allah says in the Quran: 'And of no effect is the repentance of those who continue to do evil deeds until death faces one of them and he says: 'Now I repent'.'",
    source: "Quran 4:18",
    points: 5,
    category: "knowledge",
    stage: "death",
  },
  {
    id: "question-012",
    evidenceStatus: "needs-review",
    text: "What is the significance of having 'Husn al-Khatimah' (a good ending) in Islam?",
    options: [
      { value: "paradise", label: "It indicates one will enter Paradise" },
      { value: "ease", label: "It means one will have an easy questioning in the grave" },
      { value: "status", label: "It determines one's status in the afterlife" },
      { value: "all", label: "All of the above" },
    ],
    correctAnswer: "all",
    explanation:
      "'Husn al-Khatimah' (a good ending) refers to dying in a state of faith and obedience. It is significant because it indicates one's final state before meeting Allah, which affects one's destination in the afterlife, the ease of questioning in the grave, and one's status in Paradise.",
    reference:
      "The Prophet (PBUH) said: 'Verily, deeds are judged by their endings.' This emphasizes the importance of one's state at the time of death.",
    source: "Sahih al-Bukhari",
    points: 5,
    category: "knowledge",
    stage: "death",
  },
  {
    id: "question-013",
    evidenceStatus: "needs-review",
    text: "What should Muslims do immediately after someone has passed away?",
    options: [
      { value: "eyes", label: "Gently close the eyes of the deceased" },
      { value: "dua", label: "Make dua (supplication) for the deceased" },
      { value: "cover", label: "Cover the entire body with a clean sheet" },
      { value: "all", label: "All of the above" },
    ],
    correctAnswer: "all",
    explanation:
      "After death, Muslims should gently close the eyes of the deceased, make dua for them, and cover the entire body with a clean sheet. These actions show respect for the dignity of the deceased and follow the Sunnah of the Prophet Muhammad (PBUH).",
    reference:
      "When the Prophet (PBUH) passed away, he was covered with a Yemeni sheet. These practices are also mentioned in various hadith regarding the treatment of the deceased.",
    source: "Sahih al-Bukhari and Sahih Muslim",
    points: 5,
    category: "worship",
    stage: "death",
  },

  // Soul Journey Stage Questions
  {
    id: "question-014",
    evidenceStatus: "needs-review",
    text: "What happens to the soul of a believer immediately after it leaves the body?",
    options: [
      { value: "a", label: "It is taken directly to Paradise" },
      { value: "b", label: "It is wrapped in shrouds from Paradise and carried upward through the heavens" },
      { value: "c", label: "It remains near the body until burial" },
      { value: "d", label: "It immediately faces judgment" },
    ],
    correctAnswer: "b",
    explanation:
      "According to hadith, the soul of a believer is wrapped in shrouds from Paradise and carried upward through the heavens, where it is welcomed by other souls and angels.",
    stage: "soul_journey",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-015",
    evidenceStatus: "needs-review",
    text: "What happens to the soul of a disbeliever after death according to Islamic tradition?",
    options: [
      { value: "a", label: "It is wrapped in coarse cloths from Hell and the gates of heaven are not opened for it" },
      { value: "b", label: "It immediately enters Hellfire" },
      { value: "c", label: "It ceases to exist" },
      { value: "d", label: "It is given another chance to believe" },
    ],
    correctAnswer: "a",
    explanation:
      "According to hadith, the soul of a disbeliever is wrapped in coarse cloths from Hell and carried upward, but the gates of heaven are not opened for it, and it is cast down to earth.",
    stage: "soul_journey",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-016",
    evidenceStatus: "needs-review",
    text: "Does the soul witness its own funeral proceedings?",
    options: [
      { value: "a", label: "No, the soul immediately departs to the afterlife" },
      { value: "b", label: "Yes, the soul witnesses its funeral and hears what people say" },
      { value: "c", label: "Only the souls of righteous people witness their funerals" },
      { value: "d", label: "The soul is unconscious until the Day of Judgment" },
    ],
    correctAnswer: "b",
    explanation:
      "According to hadith, the soul returns to witness its funeral and burial, and it can hear what people say about it.",
    stage: "soul_journey",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-017",
    evidenceStatus: "reviewed",
    text: "Which statement about a 'silver cord' connecting the soul and body is accurate?",
    options: [
      { value: "a", label: "It is explicitly described in the Quran" },
      { value: "b", label: "It is established in an authentic Prophetic hadith" },
      { value: "c", label: "It is not established as an Islamic teaching by the Quran or authentic Sunnah" },
      { value: "d", label: "It is the Quranic name for Barzakh" },
    ],
    correctAnswer: "c",
    explanation:
      "The phrase 'silver cord' is not an established description in the Quran or authentic Sunnah. Barzaq must not present imagery or terminology from other spiritual traditions as Islamic doctrine. The Quran uses the term Barzakh for the barrier until resurrection (23:100).",
    reference: "Quran 23:100",
    source: "Quran",
    stage: "soul_journey",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-018",
    evidenceStatus: "needs-review",
    text: "What does the Quran say about where the souls go after death?",
    options: [
      { value: "a", label: "They go directly to Paradise or Hellfire" },
      { value: "b", label: "They enter a state of sleep until resurrection" },
      { value: "c", label: "They enter Barzakh, an intermediate state until the Day of Resurrection" },
      { value: "d", label: "They are reincarnated into new bodies" },
    ],
    correctAnswer: "c",
    explanation:
      "The Quran mentions in Surah Al-Mu'minun (23:100): 'And behind them is a barrier (barzakh) until the Day they are resurrected.' This refers to the intermediate state souls enter after death.",
    stage: "soul_journey",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-019",
    evidenceStatus: "needs-review",
    text: "According to Islamic tradition, what happens to the soul immediately after it leaves the body?",
    options: [
      { value: "journey", label: "It begins a journey through the heavens" },
      { value: "sleep", label: "It sleeps until the Day of Judgment" },
      { value: "judgment", label: "It is immediately judged" },
      { value: "reincarnation", label: "It enters another body" },
    ],
    correctAnswer: "journey",
    explanation:
      "After death, the soul begins a journey. For believers, the soul is carried upward through the heavens, while for disbelievers, the soul faces obstacles in its ascent.",
    reference:
      "The Prophet (PBUH) described the journey of the soul after death in detail, including how it is taken up to the heavens.",
    source: "Mentioned in various hadith including those in Sahih Muslim",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-020",
    evidenceStatus: "needs-review",
    text: "Does the soul of the deceased witness its own funeral?",
    options: [
      { value: "yes", label: "Yes, the soul witnesses the funeral and burial" },
      { value: "no", label: "No, the soul immediately departs to another realm" },
      { value: "sometimes", label: "Only the souls of righteous people witness their funerals" },
      { value: "unknown", label: "This is not mentioned in Islamic sources" },
    ],
    correctAnswer: "yes",
    explanation:
      "According to Islamic tradition, the soul of the deceased witnesses its funeral and hears the words of those present.",
    reference:
      "The Prophet (PBUH) said: 'The deceased hears the beating of their sandals when they depart (after burial).'",
    source: "Sahih al-Bukhari 1338",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-021",
    evidenceStatus: "needs-review",
    text: "How do the angels treat the soul of a believer during its journey after death?",
    options: [
      { value: "honor", label: "With honor, wrapping it in a shroud from Paradise" },
      { value: "neutral", label: "With neutrality, simply guiding it" },
      { value: "harsh", label: "With harshness, as a test" },
      { value: "ignore", label: "They ignore it, letting it find its own way" },
    ],
    correctAnswer: "honor",
    explanation:
      "According to hadith, the angels treat the soul of a believer with honor, wrapping it in a shroud from Paradise and carrying it with sweet fragrance through the heavens, where it is welcomed by other souls and angels.",
    reference:
      "The Prophet (PBUH) said: 'When the believer's soul is taken, it is received by two angels who take it up (to heaven), and those in heaven say: A good soul that has come from the earth. May Allah bless you and the body you used to inhabit.'",
    source: "Sahih Muslim",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-022",
    evidenceStatus: "needs-review",
    text: "What happens when the soul of a believer reaches the heavens?",
    options: [
      { value: "welcomed", label: "It is welcomed by the angels and the gates are opened" },
      { value: "tested", label: "It is tested with difficult questions" },
      { value: "judged", label: "It is immediately judged" },
      { value: "returned", label: "It is immediately returned to earth" },
    ],
    correctAnswer: "welcomed",
    explanation:
      "According to hadith, when the soul of a believer reaches the heavens, it is welcomed by the angels, and the gates of heaven are opened for it. The soul is greeted with joy and recognition.",
    reference:
      "The Prophet (PBUH) described how the soul of a believer is carried upward, and at each gate of heaven, the angels ask 'Who is this?' and when told, they say 'Welcome to him, what a wonderful arrival!'",
    source: "Narrated in various hadith collections",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-023",
    evidenceStatus: "needs-review",
    text: "What happens to the soul of a disbeliever during its journey after death?",
    options: [
      { value: "harsh", label: "It is treated harshly and the gates of heaven are closed to it" },
      { value: "same", label: "It is treated the same as a believer's soul" },
      { value: "limbo", label: "It remains in limbo, neither ascending nor descending" },
      { value: "nothing", label: "Nothing happens as the soul ceases to exist" },
    ],
    correctAnswer: "harsh",
    explanation:
      "According to hadith, the soul of a disbeliever is treated harshly during its journey. It is wrapped in coarse cloth, and when it is carried up to the heavens, the gates are not opened for it, and it is cast down to earth.",
    reference:
      "The Prophet (PBUH) said regarding the disbeliever's soul: 'It is wrapped in a rough sackcloth... and when it is taken up to heaven, the gates are not opened for it, and Allah says: 'Record his book in Sijjin (a place for evil souls).'",
    source: "Narrated in various hadith collections",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-024",
    evidenceStatus: "needs-review",
    text: "Can the souls of the deceased communicate with the living?",
    options: [
      { value: "limited", label: "They have limited awareness but cannot directly communicate" },
      { value: "yes", label: "Yes, they can freely communicate with the living" },
      { value: "no", label: "No, they have no awareness of the living" },
      { value: "dreams", label: "Only through dreams" },
    ],
    correctAnswer: "limited",
    explanation:
      "According to Islamic belief, the souls of the deceased have a limited awareness of the living world. They can hear greetings and may be aware of visits to their graves, but they cannot directly communicate with or influence the living.",
    reference:
      "The Prophet (PBUH) said: 'When any person passes by the grave of his brother believer whom he knew in the world and he greets him, Allah returns his soul to him so that he may return his greeting.'",
    source: "Narrated by Abu Hurairah",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-025",
    evidenceStatus: "needs-review",
    text: "What is 'Illiyyin' mentioned in relation to the soul's journey?",
    options: [
      { value: "register", label: "The register where the deeds of the righteous are recorded" },
      { value: "place", label: "A physical place in the heavens" },
      { value: "angel", label: "The name of an angel who guides souls" },
      { value: "test", label: "A test that souls must pass" },
    ],
    correctAnswer: "register",
    explanation:
      "'Illiyyin' is mentioned in the Quran as the register where the deeds of the righteous are recorded. During the soul's journey, the soul of a believer is said to have its book recorded in 'Illiyyin'.",
    reference:
      "Allah says in the Quran: 'Indeed, the record of the righteous is in 'Illiyyin. And what can make you know what is 'Illiyyin? It is a register inscribed. Which is witnessed by those brought near (to Allah).'",
    source: "Quran 83:18-21",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-026",
    evidenceStatus: "needs-review",
    text: "What is 'Sijjin' mentioned in relation to the soul's journey?",
    options: [
      { value: "register", label: "The register where the deeds of the wicked are recorded" },
      { value: "place", label: "A physical place in the earth" },
      { value: "angel", label: "The name of an angel who punishes souls" },
      { value: "test", label: "A test that souls must fail" },
    ],
    correctAnswer: "register",
    explanation:
      "'Sijjin' is mentioned in the Quran as the register where the deeds of the wicked are recorded. During the soul's journey, the soul of a disbeliever is said to have its book recorded in 'Sijjin'.",
    reference:
      "Allah says in the Quran: 'No! Indeed, the record of the wicked is in Sijjin. And what can make you know what is Sijjin? It is a register inscribed.'",
    source: "Quran 83:7-9",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-027",
    evidenceStatus: "needs-review",
    text: "According to Islamic tradition, can the souls of the deceased see or hear the living?",
    options: [
      { value: "limited", label: "They have limited ability to perceive the living" },
      { value: "full", label: "They have full awareness of everything the living do" },
      { value: "none", label: "They have no perception of the living" },
      { value: "relatives", label: "They can only perceive their close relatives" },
    ],
    correctAnswer: "limited",
    explanation:
      "According to Islamic tradition, the souls of the deceased have a limited ability to perceive the living. They can hear greetings, are aware when people visit their graves, and may know when people pray for them, but they do not have full awareness of everything happening in the world.",
    reference:
      "The Prophet (PBUH) said: 'The deceased recognizes those who wash him, those who carry him, and those who lower him into the grave.'",
    source: "Narrated in various hadith collections",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-028",
    evidenceStatus: "needs-review",
    text: "What happens to the soul between its journey through the heavens and its questioning in the grave?",
    options: [
      { value: "return", label: "It returns to the body for questioning" },
      { value: "wait", label: "It waits in a state of suspension" },
      { value: "judgment", label: "It faces immediate judgment" },
      { value: "sleep", label: "It sleeps until resurrection" },
    ],
    correctAnswer: "return",
    explanation:
      "According to Islamic tradition, after the soul's journey through the heavens, it returns to the body in the grave for questioning by the angels Munkar and Nakir. This return is not a complete restoration of life but a special state for the purpose of questioning.",
    reference:
      "The Prophet (PBUH) described how the soul is returned to the body when the two angels come to question the deceased in the grave.",
    source: "Narrated in various hadith collections",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-029",
    evidenceStatus: "needs-review",
    text: "Do the souls of the deceased meet or recognize each other?",
    options: [
      { value: "yes", label: "Yes, souls can meet and recognize each other" },
      { value: "no", label: "No, souls are isolated from each other" },
      { value: "family", label: "Only souls of family members can recognize each other" },
      { value: "unknown", label: "This is not mentioned in Islamic sources" },
    ],
    correctAnswer: "yes",
    explanation:
      "According to Islamic tradition, the souls of the deceased can meet and recognize each other. They may gather together and inquire about those they knew in the worldly life.",
    reference:
      "The Prophet (PBUH) said: 'The souls of the believers meet one another from a distance of a day's journey.'",
    source: "Narrated by Ibn Abdul-Barr",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },
  {
    id: "question-030",
    evidenceStatus: "needs-review",
    text: "What is the state of martyrs' souls after death according to Islamic belief?",
    options: [
      { value: "birds", label: "In the crops of green birds in Paradise" },
      { value: "sleep", label: "In a state of sleep until resurrection" },
      { value: "grave", label: "In their graves like other souls" },
      { value: "judgment", label: "Immediately facing judgment" },
    ],
    correctAnswer: "birds",
    explanation:
      "According to Islamic belief, the souls of martyrs are in the crops of green birds in Paradise. They are free to roam in Paradise, eat from its fruits, and enjoy its pleasures while other souls are still in Barzakh.",
    reference:
      "The Prophet (PBUH) said: 'The souls of the martyrs live in the bodies of green birds who have their nests in chandeliers hung from the throne of the Almighty.'",
    source: "Sahih Muslim",
    points: 5,
    category: "knowledge",
    stage: "soul_journey",
  },

  // Questioning in the Grave Questions
  {
    id: "question-031",
    evidenceStatus: "needs-review",
    text: "According to hadith, what do the angels Munkar and Nakir do?",
    options: [
      { value: "a", label: "They record good and bad deeds during life" },
      { value: "b", label: "They question the deceased in the grave about their faith" },
      { value: "c", label: "They guard the gates of Paradise" },
      { value: "d", label: "They blow the trumpet on the Day of Resurrection" },
    ],
    correctAnswer: "b",
    explanation:
      "According to hadith, Munkar and Nakir are two angels who visit the deceased in their grave to question them about their faith, asking about their Lord, religion, and the Prophet Muhammad (PBUH).",
    stage: "questioning",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-032",
    evidenceStatus: "needs-review",
    text: "What are the main questions asked by Munkar and Nakir?",
    options: [
      { value: "a", label: "About one's wealth and how it was spent" },
      { value: "b", label: "About one's good and bad deeds" },
      { value: "c", label: "About one's Lord, religion, and the Prophet" },
      { value: "d", label: "About one's family and relationships" },
    ],
    correctAnswer: "c",
    explanation:
      "According to hadith, the main questions asked by Munkar and Nakir are: 'Who is your Lord? What is your religion? Who is this man (Prophet Muhammad) who was sent among you?'",
    stage: "questioning",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-033",
    evidenceStatus: "needs-review",
    text: "What happens to believers who answer the questions correctly?",
    options: [
      { value: "a", label: "They are immediately taken to Paradise" },
      { value: "b", label: "They are granted comfort and shown their place in Paradise" },
      { value: "c", label: "They are given special rewards on the Day of Judgment" },
      { value: "d", label: "They are exempted from further questioning" },
    ],
    correctAnswer: "b",
    explanation:
      "According to hadith, believers who answer correctly are granted comfort in their graves, their graves are expanded, and they are shown their place in Paradise.",
    stage: "questioning",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-034",
    evidenceStatus: "needs-review",
    text: "What happens to those who cannot answer the questions?",
    options: [
      { value: "a", label: "They are given another chance later" },
      { value: "b", label: "They face distress and punishment in the grave" },
      { value: "c", label: "They are immediately sent to Hellfire" },
      { value: "d", label: "Their souls are sent back to Earth" },
    ],
    correctAnswer: "b",
    explanation:
      "According to hadith, those who cannot answer the questions face distress and punishment in their graves, which is a preview of the punishment of Hellfire.",
    stage: "questioning",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-035",
    evidenceStatus: "needs-review",
    text: "What does the Quran say about Allah keeping believers firm with 'the firm word'?",
    options: [
      { value: "a", label: "It refers to the Quran itself" },
      { value: "b", label: "It refers to the testimony of faith during questioning in the grave" },
      { value: "c", label: "It refers to promises made to Allah during life" },
      { value: "d", label: "It refers to oaths taken by believers" },
    ],
    correctAnswer: "b",
    explanation:
      "The Quran states in Surah Ibrahim (14:27): 'Allah keeps firm those who believe, with the firm word, in worldly life and in the Hereafter.' Many scholars interpret this as referring to the ability of believers to answer correctly during questioning in the grave.",
    stage: "questioning",
    category: "knowledge",
    points: 5,
  },
  {
    id: "question-036",
    evidenceStatus: "needs-review",
    text: "Who is your Lord?",
    options: [
      { value: "allah", label: "Allah (God)" },
      { value: "wealth", label: "My wealth and possessions" },
      { value: "self", label: "I am my own master" },
      { value: "unsure", label: "I am not sure" },
    ],
    correctAnswer: "allah",
    explanation:
      "The first question asked in the grave is about your Lord. The correct answer is Allah, the One and Only God, Creator of all things.",
    reference:
      "Based on the hadith in Sunan al-Tirmidhi 1071 where the Prophet Muhammad (PBUH) mentioned that the deceased will be asked about their Lord.",
    source: "Sunan al-Tirmidhi 1071",
    points: 10,
    category: "faith",
    stage: "questioning",
  },
  {
    id: "question-037",
    evidenceStatus: "needs-review",
    text: "What is your religion?",
    options: [
      { value: "islam", label: "Islam" },
      { value: "culture", label: "The religion of my family and culture" },
      { value: "none", label: "I have no religion" },
      { value: "unsure", label: "I am not sure" },
    ],
    correctAnswer: "islam",
    explanation:
      "The second question asked in the grave is about your religion. The correct answer is Islam, the religion of submission to Allah.",
    reference:
      "Based on the hadith in Sunan al-Tirmidhi 1071 where the Prophet Muhammad (PBUH) mentioned that the deceased will be asked about their religion.",
    source: "Sunan al-Tirmidhi 1071",
    points: 10,
    category: "faith",
    stage: "questioning",
  },
  {
    id: "question-038",
    evidenceStatus: "needs-review",
    text: "Who is Muhammad?",
    options: [
      { value: "prophet", label: "The Prophet and Messenger of Allah" },
      { value: "historical", label: "A historical figure" },
      { value: "leader", label: "A political leader" },
      { value: "unsure", label: "I am not sure" },
    ],
    correctAnswer: "prophet",
    explanation:
      "The third question asked in the grave is about the Prophet Muhammad (PBUH). The correct answer is that he is the Prophet and Messenger of Allah, sent as a mercy to all worlds.",
    reference:
      "Based on the hadith in Sunan al-Tirmidhi 1071 where the Prophet Muhammad (PBUH) mentioned that the deceased will be asked about who Muhammad is.",
    source: "Sunan al-Tirmidhi 1071",
    points: 10,
    category: "faith",
    stage: "questioning",
  },
  {
    id: "question-039",
    evidenceStatus: "needs-review",
    text: "What is the most important pillar of Islam?",
    options: [
      { value: "shahada", label: "Shahada (Declaration of Faith)" },
      { value: "salah", label: "Salah (Prayer)" },
      { value: "zakat", label: "Zakat (Charity)" },
      { value: "hajj", label: "Hajj (Pilgrimage)" },
    ],
    correctAnswer: "shahada",
    explanation:
      "The Shahada (Declaration of Faith) is the most important pillar of Islam, as it is the foundation upon which all other acts of worship are built.",
    reference:
      "The Prophet Muhammad (PBUH) said: 'Islam is built upon five: the testimony that there is no deity worthy of worship except Allah and that Muhammad is the Messenger of Allah...'",
    source: "Sahih al-Bukhari 8 and Sahih Muslim 16",
    points: 5,
    category: "faith",
    stage: "questioning",
  },
  {
    id: "question-040",
    evidenceStatus: "needs-review",
    text: "Who are the angels that question the deceased in the grave?",
    options: [
      { value: "munkar_nakir", label: "Munkar and Nakir" },
      { value: "jibril_mikail", label: "Jibril (Gabriel) and Mikail (Michael)" },
      { value: "israfil_izrail", label: "Israfil and Izrail" },
      { value: "kiraman_katibin", label: "Kiraman Katibin (Recording Angels)" },
    ],
    correctAnswer: "munkar_nakir",
    explanation:
      "According to Islamic tradition, Munkar and Nakir are the two angels who visit the deceased in their grave to question them about their faith. Their names mean 'The Denied One' and 'The Denier' or 'The Unknown' and 'The Repudiating'.",
    reference:
      "The Prophet (PBUH) said: 'When the deceased is buried, two blue-black angels come to him. One is called Munkar and the other Nakir...'",
    source: "Narrated in Sunan al-Tirmidhi",
    points: 5,
    category: "knowledge",
    stage: "questioning",
  },
  {
    id: "question-041",
    evidenceStatus: "needs-review",
    text: "What happens to the grave of a believer during questioning?",
    options: [
      { value: "expands", label: "It expands as far as the eye can see" },
      { value: "normal", label: "It remains normal with no change" },
      { value: "constricts", label: "It constricts around them" },
      { value: "light", label: "It becomes filled with light" },
    ],
    correctAnswer: "expands",
    explanation:
      "According to hadith, when a believer is questioned in the grave and answers correctly, their grave is expanded for them as far as the eye can see, and it is filled with light and comfort.",
    reference:
      "The Prophet (PBUH) said: 'When a believer answers correctly, his grave is expanded for him to the extent of seventy cubits, and it is illuminated for him.'",
    source: "Narrated in various hadith collections",
    points: 5,
    category: "knowledge",
    stage: "questioning",
  },
  {
    id: "question-042",
    evidenceStatus: "needs-review",
    text: "What happens to the grave of a disbeliever during questioning?",
    options: [
      { value: "expands", label: "It expands comfortably" },
      { value: "normal", label: "It remains normal with no change" },
      { value: "constricts", label: "It constricts until the ribs interlock" },
      { value: "disappears", label: "The grave disappears and they fall into a void" },
    ],
    correctAnswer: "constricts",
    explanation:
      "According to hadith, when a disbeliever fails to answer the questions correctly in the grave, the grave constricts around them until their ribs interlock (cross over each other), causing great distress.",
    reference:
      "The Prophet (PBUH) said regarding the disbeliever in the grave: 'His grave is compressed around him until his ribs are interlaced with each other.'",
    source: "Sahih al-Bukhari",
    points: 5,
    category: "knowledge",
    stage: "questioning",
  },
  {
    id: "question-043",
    evidenceStatus: "needs-review",
    text: "What should Muslims regularly seek refuge from regarding the grave?",
    options: [
      { value: "punishment", label: "The punishment of the grave" },
      { value: "loneliness", label: "The loneliness of the grave" },
      { value: "questioning", label: "The questioning itself" },
      { value: "nothing", label: "Nothing, as believers have nothing to fear" },
    ],
    correctAnswer: "punishment",
    explanation:
      "Muslims are taught to regularly seek refuge with Allah from the punishment of the grave ('adhab al-qabr). The Prophet Muhammad (PBUH) used to do this in his prayers and taught his companions to do the same.",
    reference:
      "The Prophet (PBUH) used to supplicate: 'O Allah, I seek refuge with You from the punishment of the grave, from the punishment of the Fire, from the trials of life and death, and from the evil of the trial of the Dajjal.'",
    source: "Sahih Muslim",
    points: 5,
    category: "worship",
    stage: "questioning",
  },
  {
    id: "question-044",
    evidenceStatus: "needs-review",
    text: "What deeds can protect a person from the trials of the grave according to hadith?",
    options: [
      { value: "quran", label: "Reciting Surah Al-Mulk regularly" },
      { value: "shaheed", label: "Dying as a martyr (shaheed)" },
      { value: "friday", label: "Dying on Friday or during Ramadan" },
      { value: "all", label: "All of the above" },
    ],
    correctAnswer: "all",
    explanation:
      "According to various hadith, all of these can protect from the trials of the grave: regularly reciting Surah Al-Mulk, dying as a martyr (shaheed), and dying on Friday or during Ramadan. Each has specific hadith mentioning their protective benefits.",
    reference:
      "The Prophet (PBUH) said: 'Surah Tabarak (Al-Mulk) is a protector from the punishment of the grave.' He also said: 'The martyr is protected from the trial of the grave.' And: 'Whoever dies on Friday or the night of Friday, Allah will protect him from the trial of the grave.'",
    source: "Narrated in various hadith collections including Sunan al-Tirmidhi",
    points: 5,
    category: "knowledge",
    stage: "questioning",
  },
  {
    id: "question-045",
    evidenceStatus: "needs-review",
    text: "According to Islamic belief, can the living benefit the deceased during their questioning?",
    options: [
      { value: "yes", label: "Yes, through dua (supplication) and charity on their behalf" },
      { value: "no", label: "No, once someone dies, nothing can help them" },
      { value: "family", label: "Only family members' good deeds can help" },
      { value: "scholars", label: "Only the prayers of scholars can help" },
    ],
    correctAnswer: "yes",
    explanation:
      "According to Islamic belief, the living can benefit the deceased through dua (supplication), giving charity on their behalf, performing Hajj for them if they were unable, and paying off their debts. These acts can ease their situation in the grave.",
    reference:
      "The Prophet (PBUH) said: 'When a person dies, his deeds come to an end except for three: ongoing charity, beneficial knowledge, or a righteous child who prays for him.'",
    source: "Sahih Muslim",
    points: 5,
    category: "knowledge",
    stage: "questioning",
  },
  {
    id: "question-046",
    evidenceStatus: "needs-review",
    text: "What is the relationship between one's daily prayers (Salah) and answering the questions in the grave?",
    options: [
      { value: "strength", label: "Regular prayer strengthens one's ability to answer correctly" },
      { value: "none", label: "There is no relationship between prayer and grave questioning" },
      { value: "automatic", label: "Those who pray five times daily are not questioned" },
      { value: "harder", label: "Those who pray regularly face more difficult questions" },
    ],
    correctAnswer: "strength",
    explanation:
      "According to Islamic teachings, regular prayer strengthens one's faith and connection to Allah, which helps in answering the questions in the grave correctly. Prayer is a reminder of one's Lord, religion, and the Prophet, which are the subjects of questioning.",
    reference:
      "The Prophet (PBUH) said: 'The first thing that will be judged among a person's deeds on the Day of Resurrection is the prayer. If it is sound, then the rest of his deeds will be sound. And if it is bad, then the rest of his deeds will be bad.'",
    source: "Sunan al-Tirmidhi",
    points: 5,
    category: "worship",
    stage: "questioning",
  },

  // Barzakh Questions
  {
    id: "question-047",
    evidenceStatus: "needs-review",
    text: "What is Barzakh in Islamic belief?",
    options: [
      { value: "intermediate", label: "The intermediate state between death and resurrection" },
      { value: "judgment", label: "The place of final judgment" },
      { value: "paradise", label: "A section of Paradise" },
      { value: "purgatory", label: "A place to purify sins before entering Paradise" },
    ],
    correctAnswer: "intermediate",
    explanation:
      "Barzakh refers to the intermediate state or barrier between death and resurrection, where souls reside until the Day of Judgment.",
    reference: "Allah says in the Quran: 'And behind them is a barrier (barzakh) until the Day they are resurrected.'",
    source: "Quran 23:100",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },
  {
    id: "question-048",
    evidenceStatus: "needs-review",
    text: "How do the righteous experience Barzakh according to Islamic tradition?",
    options: [
      { value: "preview", label: "They experience a preview of Paradise's pleasures" },
      { value: "sleep", label: "They sleep peacefully until resurrection" },
      { value: "nothing", label: "They have no consciousness until resurrection" },
      { value: "purgatory", label: "They undergo purification for minor sins" },
    ],
    correctAnswer: "preview",
    explanation: "The righteous souls in Barzakh experience a preview or foretaste of the pleasures of Paradise.",
    reference:
      "The Prophet (PBUH) said: 'When a believer dies, his soul is received by the angels of mercy... and he is given glad tidings of the pleasures of Allah and fragrance and a Lord who is not angry.'",
    source: "Narrated in Musnad Ahmad",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },
  {
    id: "question-049",
    evidenceStatus: "needs-review",
    text: "What happens to a person who neglects their prayers?",
    options: [
      { value: "sin", label: "It is a major sin that requires repentance" },
      { value: "minor", label: "It is a minor issue with no consequences" },
      { value: "cultural", label: "It is just a cultural practice" },
      { value: "optional", label: "Prayer is optional in Islam" },
    ],
    correctAnswer: "sin",
    explanation:
      "Neglecting prayer (Salah) is considered a major sin in Islam. The Prophet Muhammad (PBUH) emphasized the importance of prayer as the distinction between faith and disbelief.",
    reference: "The Prophet Muhammad (PBUH) said: 'Between a person and disbelief is leaving the prayer.'",
    source: "Sahih Muslim 82",
    points: 5,
    category: "worship",
    stage: "barzakh",
  },
  {
    id: "question-050",
    evidenceStatus: "needs-review",
    text: "How do the sinful experience Barzakh according to Islamic tradition?",
    options: [
      { value: "preview_hell", label: "They experience a preview of Hellfire's punishment" },
      { value: "sleep", label: "They sleep without dreams until resurrection" },
      { value: "nothing", label: "They have no consciousness until resurrection" },
      { value: "same", label: "They experience the same as the righteous" },
    ],
    correctAnswer: "preview_hell",
    explanation:
      "According to Islamic tradition, the sinful souls in Barzakh experience a preview or foretaste of the punishment of Hellfire. They are shown their place in Hell each morning and evening.",
    reference:
      "Allah says in the Quran regarding the people of Pharaoh: 'The Fire; they are exposed to it morning and evening. And the Day the Hour appears [it will be said], 'Make the people of Pharaoh enter the severest punishment.''",
    source: "Quran 40:46",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },
  {
    id: "question-051",
    evidenceStatus: "needs-review",
    text: "Can the souls in Barzakh communicate with each other?",
    options: [
      { value: "yes", label: "Yes, souls can meet and communicate with each other" },
      { value: "no", label: "No, souls are isolated from each other" },
      { value: "righteous", label: "Only righteous souls can communicate" },
      { value: "family", label: "Only souls of family members can communicate" },
    ],
    correctAnswer: "yes",
    explanation:
      "According to Islamic tradition, souls in Barzakh can meet and communicate with each other. They may inquire about people they knew in the worldly life and share news about what happened after their death.",
    reference:
      "The Prophet (PBUH) mentioned that when a deceased person is placed in the grave, he is approached by the souls of believers who died before him, who ask him about those still living in the world.",
    source: "Narrated in various hadith collections",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },
  {
    id: "question-052",
    evidenceStatus: "needs-review",
    text: "What is the duration of Barzakh?",
    options: [
      { value: "until_resurrection", label: "From death until the Day of Resurrection" },
      { value: "40_days", label: "Only 40 days after death" },
      { value: "1000_years", label: "Exactly 1000 years" },
      { value: "varies", label: "It varies for each person based on their deeds" },
    ],
    correctAnswer: "until_resurrection",
    explanation:
      "Barzakh lasts from the moment of death until the Day of Resurrection (Yawm al-Qiyamah). It is the intermediate state where souls reside while waiting for the final judgment.",
    reference: "Allah says in the Quran: 'And behind them is a barrier (barzakh) until the Day they are resurrected.'",
    source: "Quran 23:100",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },
  {
    id: "question-053",
    evidenceStatus: "needs-review",
    text: "What happens to the souls of children who die before reaching maturity?",
    options: [
      { value: "paradise", label: "They go directly to Paradise" },
      { value: "test", label: "They are tested in Barzakh" },
      { value: "limbo", label: "They remain in a state of limbo" },
      { value: "parents", label: "Their fate depends on their parents' faith" },
    ],
    correctAnswer: "paradise",
    explanation:
      "According to Islamic belief, children who die before reaching the age of maturity (puberty) go directly to Paradise, regardless of their parents' faith. They are not held accountable as they have not reached the age of responsibility.",
    reference:
      "The Prophet (PBUH) saw a vision of Ibrahim (his son who died in infancy) in Paradise. He also said: 'The children of believers are in Paradise.'",
    source: "Narrated in various hadith collections",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },
  {
    id: "question-054",
    evidenceStatus: "needs-review",
    text: "What is the concept of 'Thawab al-Qabr' (Reward of the Grave) in Islam?",
    options: [
      { value: "rewards", label: "Rewards that reach the deceased from good deeds done on their behalf" },
      { value: "automatic", label: "Automatic rewards given to everyone in the grave" },
      { value: "physical", label: "Physical comforts provided in the grave" },
      { value: "myth", label: "A concept not found in authentic Islamic teachings" },
    ],
    correctAnswer: "rewards",
    explanation:
      "'Thawab al-Qabr' refers to the rewards that reach the deceased in Barzakh from good deeds done on their behalf by the living, such as charity, dua (supplication), Hajj, and recitation of the Quran.",
    reference:
      "The Prophet (PBUH) said: 'When a person dies, his deeds come to an end except for three: ongoing charity, beneficial knowledge, or a righteous child who prays for him.'",
    source: "Sahih Muslim",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },
  {
    id: "question-055",
    evidenceStatus: "needs-review",
    text: "What is the Islamic view on visiting graves?",
    options: [
      { value: "encouraged", label: "It is encouraged as a reminder of death" },
      { value: "forbidden", label: "It is completely forbidden" },
      { value: "women", label: "It is allowed for men but forbidden for women" },
      { value: "neutral", label: "Islam has no position on visiting graves" },
    ],
    correctAnswer: "encouraged",
    explanation:
      "Visiting graves is encouraged in Islam as it serves as a reminder of death and the afterlife. The Prophet Muhammad (PBUH) initially prohibited it to establish monotheism firmly, but later permitted and even encouraged it.",
    reference:
      "The Prophet (PBUH) said: 'I had forbidden you from visiting graves, but now you should visit them, for they remind you of the Hereafter.'",
    source: "Sahih Muslim",
    points: 5,
    category: "worship",
    stage: "barzakh",
  },
  {
    id: "question-056",
    evidenceStatus: "needs-review",
    text: "What is the proper etiquette when visiting graves according to Islamic teachings?",
    options: [
      { value: "greet_dua", label: "Greet the deceased and make dua for them" },
      { value: "offerings", label: "Leave food offerings at the grave" },
      { value: "music", label: "Play music to comfort the deceased" },
      { value: "talk", label: "Have lengthy conversations with the deceased" },
    ],
    correctAnswer: "greet_dua",
    explanation:
      "The proper etiquette when visiting graves in Islam is to greet the deceased with salam (peace), make dua (supplication) for them, and reflect on death and the afterlife. It is not permitted to leave offerings, play music, or engage in innovations not taught by the Prophet (PBUH).",
    reference:
      "The Prophet (PBUH) taught his companions to say when visiting graves: 'Peace be upon you, O inhabitants of the graves from among the believers and Muslims. Indeed, Allah willing, we will join you. We ask Allah for well-being for us and for you.'",
    source: "Sahih Muslim",
    points: 5,
    category: "worship",
    stage: "barzakh",
  },
  {
    id: "question-057",
    evidenceStatus: "needs-review",
    text: "What is the concept of 'Fitnat al-Qabr' (Trial of the Grave) in Islam?",
    options: [
      { value: "questioning", label: "The questioning by angels and subsequent reward or punishment" },
      { value: "physical", label: "Physical discomfort in the grave" },
      { value: "dreams", label: "Nightmares experienced by the deceased" },
      { value: "symbolic", label: "A symbolic concept with no literal meaning" },
    ],
    correctAnswer: "questioning",
    explanation:
      "'Fitnat al-Qabr' refers to the trial or test in the grave, which includes the questioning by the angels Munkar and Nakir and the subsequent reward or punishment based on one's answers and deeds in worldly life.",
    reference:
      "The Prophet (PBUH) said: 'When the deceased is buried, two blue-black angels come to him... They make him sit up and ask him: 'Who is your Lord? What is your religion? Who is this man who was sent among you?'",
    source: "Narrated in various hadith collections",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },
  {
    id: "question-058",
    evidenceStatus: "needs-review",
    text: "According to Islamic belief, what happens to the body in the grave during Barzakh?",
    options: [
      { value: "preserved", label: "Allah preserves it from complete decomposition" },
      { value: "irrelevant", label: "The body is irrelevant as only the soul experiences Barzakh" },
      { value: "normal", label: "It decomposes normally with no spiritual significance" },
      { value: "transformed", label: "It is transformed into a different form" },
    ],
    correctAnswer: "preserved",
    explanation:
      "According to Islamic belief, Allah preserves certain parts of the human body from complete decomposition, particularly the tailbone (coccyx) from which humans will be recreated on the Day of Resurrection. The body also has a connection to the soul during Barzakh, feeling the punishment or comfort.",
    reference:
      "The Prophet (PBUH) said: 'All of the son of Adam will be consumed by the earth except for the tailbone, from which he was created and from which he will be recreated.'",
    source: "Sahih al-Bukhari and Sahih Muslim",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },
  {
    id: "question-059",
    evidenceStatus: "needs-review",
    text: "What is the significance of the term 'Barzakh' in the Quran?",
    options: [
      { value: "barrier", label: "It means 'barrier' or 'partition' between two things" },
      { value: "grave", label: "It is simply another word for 'grave'" },
      { value: "punishment", label: "It refers specifically to punishment after death" },
      { value: "purgatory", label: "It is equivalent to the Christian concept of purgatory" },
    ],
    correctAnswer: "barrier",
    explanation:
      "The term 'Barzakh' in Arabic means 'barrier' or 'partition' between two things. In the Quran, it is used to describe the barrier between fresh and salt water that do not mix, and also the barrier or state between death and resurrection.",
    reference:
      "Allah says in the Quran: 'He released the two seas, meeting [side by side]; Between them is a barrier [barzakh] which they do not transgress.' And also: 'And behind them is a barrier [barzakh] until the Day they are resurrected.'",
    source: "Quran 55:19-20 and 23:100",
    points: 5,
    category: "knowledge",
    stage: "barzakh",
  },

  // Signs of the Hour Questions
  {
    id: "question-060",
    evidenceStatus: "needs-review",
    text: "Which of the following is considered a major sign of the Day of Judgment?",
    options: [
      { value: "dajjal", label: "The appearance of the Dajjal (Antichrist)" },
      { value: "wealth", label: "Increase in wealth and prosperity" },
      { value: "knowledge", label: "Spread of Islamic knowledge" },
      { value: "technology", label: "Advancement in technology" },
    ],
    correctAnswer: "dajjal",
    explanation:
      "The appearance of the Dajjal (Antichrist) is one of the major signs that will occur close to the Day of Judgment.",
    reference: "The Prophet (PBUH) mentioned the Dajjal as one of the major signs of the Hour in numerous hadith.",
    source: "Sahih Muslim 2901",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },
  {
    id: "question-061",
    evidenceStatus: "needs-review",
    text: "Which prophet will return to Earth before the Day of Judgment according to Islamic belief?",
    options: [
      { value: "isa", label: "Prophet Isa (Jesus)" },
      { value: "musa", label: "Prophet Musa (Moses)" },
      { value: "ibrahim", label: "Prophet Ibrahim (Abraham)" },
      { value: "none", label: "No prophet will return" },
    ],
    correctAnswer: "isa",
    explanation:
      "According to Islamic belief, Prophet Isa (Jesus) will return to Earth before the Day of Judgment to defeat the Dajjal and establish justice.",
    reference:
      "The Prophet (PBUH) said: 'By Him in Whose Hands my soul is, the son of Mary (Jesus) will shortly descend amongst you as a just ruler.'",
    source: "Sahih al-Bukhari 2476",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },

  {
    id: "question-062",
    evidenceStatus: "needs-review",
    text: "Which of the following is classified as a minor sign of the Day of Judgment?",
    options: [
      { value: "time_contraction", label: "The contraction of time" },
      { value: "sun_west", label: "The sun rising from the west" },
      { value: "gog_magog", label: "The emergence of Gog and Magog" },
      { value: "dajjal", label: "The appearance of Dajjal" },
    ],
    correctAnswer: "time_contraction",
    explanation:
      "The contraction of time is classified as a minor sign of the Day of Judgment. Minor signs are those that may occur well before the Day and may be less dramatic than major signs. Major signs include the sun rising from the west, the emergence of Gog and Magog, and the appearance of Dajjal.",
    reference:
      "The Prophet (PBUH) said: 'The Hour will not come until time contracts, so that a year will be like a month, a month like a week, a week like a day, and a day like an hour, and an hour like the burning of a palm leaf.'",
    source: "Narrated in Musnad Ahmad and authenticated by others",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },
  {
    id: "question-063",
    evidenceStatus: "needs-review",
    text: "In what order will the major signs of the Hour occur?",
    options: [
      { value: "sequence", label: "They will follow a specific sequence starting with the Dajjal" },
      { value: "simultaneous", label: "They will all occur simultaneously" },
      { value: "random", label: "They will occur in random order" },
      { value: "yearly", label: "One major sign will appear each year before the Hour" },
    ],
    correctAnswer: "sequence",
    explanation:
      "According to authentic hadith, the major signs will follow each other in succession, like beads falling from a broken string. The sequence typically begins with the appearance of the Dajjal, followed by the descent of Prophet Isa (Jesus), then the emergence of Gog and Magog, and so on.",
    reference:
      "The Prophet (PBUH) said: 'The signs will follow one another like beads on a string. When one sign passes, another follows.'",
    source: "Various hadith collections including Sahih Muslim",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },
  {
    id: "question-064",
    evidenceStatus: "needs-review",
    text: "What is the significance of the sun rising from the west as a sign of the Hour?",
    options: [
      { value: "repentance", label: "It marks the end of the time for accepted repentance" },
      { value: "minor", label: "It is just a minor sign with little significance" },
      { value: "symbolic", label: "It is symbolic and will not literally happen" },
      { value: "beginning", label: "It is the very first sign of the Hour" },
    ],
    correctAnswer: "repentance",
    explanation:
      "The sun rising from the west marks the closure of the door of repentance. After this sign, no new faith or repentance will be accepted from those who did not believe or repent before.",
    reference:
      "Allah's Messenger (PBUH) said: 'The Hour will not be established until the sun rises from the West; and when it rises and the people see it, they all will believe. And that is when no good will it do to a soul to believe then.' Then he recited the verse (6:158).",
    source: "Sahih al-Bukhari 4636",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },
  {
    id: "question-065",
    evidenceStatus: "needs-review",
    text: "Who are Gog and Magog (Yajuj and Majuj) in Islamic tradition?",
    options: [
      { value: "tribes", label: "Powerful tribes who are currently confined behind a barrier" },
      { value: "metaphor", label: "A metaphor for evil ideologies" },
      { value: "extinct", label: "Ancient tribes that are now extinct" },
      { value: "angels", label: "Angels who will punish humanity" },
    ],
    correctAnswer: "tribes",
    explanation:
      "Gog and Magog (Yajuj and Majuj) are described in Islamic texts as powerful tribes of human beings who are currently confined behind a barrier built by Dhul-Qarnayn (mentioned in the Quran). They will break free as a sign of the approaching Day of Judgment and spread corruption and destruction on earth.",
    reference:
      "Allah says in the Quran: 'Until when [the dam of] Gog and Magog has been opened and they, from every elevation, descend... And We will leave them that day surging over each other, and [then] the Horn will be blown, and We will assemble them in [one] assembly.'",
    source: "Quran 21:96-97",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },
  {
    id: "question-066",
    evidenceStatus: "needs-review",
    text: "What is 'The Beast of the Earth' (Dabbat al-Ard) that will appear as a sign of the Hour?",
    options: [
      { value: "creature", label: "A special creature that will emerge and speak to people" },
      { value: "metaphor", label: "A metaphor for environmental destruction" },
      { value: "disease", label: "A plague or pandemic" },
      { value: "leader", label: "A corrupt political leader" },
    ],
    correctAnswer: "creature",
    explanation:
      "The Beast of the Earth (Dabbat al-Ard) is described as a unique creature that will emerge from the earth as one of the major signs of the Hour. It will speak to people and distinguish believers from non-believers.",
    reference:
      "Allah says in the Quran: 'And when the word befalls them, We will bring forth for them a creature from the earth speaking to them, [saying] that the people were, of Our verses, not certain [in faith].'",
    source: "Quran 27:82",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },
  {
    id: "question-067",
    evidenceStatus: "needs-review",
    text: "Which of these signs of the Hour has the Prophet Muhammad (PBUH) indicated are already occurring?",
    options: [
      { value: "barefoot", label: "Barefoot, destitute shepherds competing in building tall structures" },
      { value: "isa", label: "The return of Prophet Isa (Jesus)" },
      { value: "beast", label: "The appearance of the Beast of the Earth" },
      { value: "smoke", label: "The great smoke (dukhan)" },
    ],
    correctAnswer: "barefoot",
    explanation:
      "The Prophet (PBUH) mentioned that one sign of the Hour is when barefoot, destitute shepherds compete in constructing tall buildings. This is considered one of the minor signs that scholars interpret as already occurring in our time, particularly in the Arabian Peninsula where nomadic people have built skyscrapers after the discovery of oil.",
    reference:
      "When Angel Jibril (Gabriel) asked the Prophet (PBUH) about the signs of the Hour, he replied: '...when the shepherds of black camels start boasting and competing with others in the construction of higher buildings.'",
    source: "Sahih al-Bukhari 50 and Sahih Muslim 8",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },
  {
    id: "question-068",
    evidenceStatus: "needs-review",
    text: "What is the Islamic view on predicting the exact time of the Day of Judgment?",
    options: [
      { value: "unknown", label: "The exact time is unknown to all creation and known only to Allah" },
      { value: "calculate", label: "It can be calculated based on signs and prophecies" },
      { value: "prophet", label: "The Prophet Muhammad (PBUH) knew but didn't reveal it" },
      { value: "soon", label: "It is precisely 100 years from when the last major sign appears" },
    ],
    correctAnswer: "unknown",
    explanation:
      "In Islam, the exact time of the Day of Judgment is known only to Allah and is not revealed to any of His creation, including prophets and angels. While signs of its approach are given, the precise timing remains a divine secret.",
    reference:
      "Allah says in the Quran: 'They ask you, [O Muhammad], about the Hour: when is its arrival? Say, 'Its knowledge is only with my Lord. None will reveal its time except Him.'",
    source: "Quran 7:187",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },
  {
    id: "question-069",
    evidenceStatus: "needs-review",
    text: "What will be the state of faith on Earth just before the major signs of the Hour begin?",
    options: [
      { value: "decline", label: "True faith will be rare and righteous people will be decreasing" },
      { value: "increase", label: "Faith will be increasing worldwide" },
      { value: "unchanged", label: "The state of faith will be the same as in all times" },
      { value: "none", label: "There will be no believers left on Earth" },
    ],
    correctAnswer: "decline",
    explanation:
      "According to various hadiths, just before the major signs of the Hour begin, true faith will be rare, and the number of righteous people will be decreasing. Knowledge of the religion will be diminishing, and ignorance and various forms of immorality will be widespread.",
    reference:
      "The Prophet (PBUH) said: 'The Hour will not be established until knowledge is taken away, earthquakes increase, time passes quickly, afflictions appear, and there is much al-harj (killing).' They said, 'O Messenger of Allah, what is al-harj?' He said, 'Killing, killing.'",
    source: "Sahih al-Buk  'O Messenger of Allah, what is al-harj?' He said, 'Killing, killing.'",
    points: 5,
    category: "knowledge",
    stage: "signs",
  },

  // Resurrection Questions
  {
    id: "question-070",
    evidenceStatus: "needs-review",
    text: "How will the resurrection begin according to Islamic tradition?",
    options: [
      { value: "trumpet", label: "The blowing of the Trumpet by the Angel Israfil" },
      { value: "earthquake", label: "A massive earthquake" },
      { value: "rain", label: "A special rain that will cause bodies to grow" },
      { value: "light", label: "A blinding light from the sky" },
    ],
    correctAnswer: "trumpet",
    explanation:
      "The resurrection will begin with the blowing of the Trumpet (Sur) by the Angel Israfil, causing all creatures to fall unconscious, followed by a second blow that will resurrect all souls.",
    reference:
      "Allah says in the Quran: 'And the Horn will be blown, and whoever is in the heavens and whoever is on the earth will fall dead except whom Allah wills. Then it will be blown again, and at once they will be standing, looking on.'",
    source: "Quran 39:68",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-071",
    evidenceStatus: "needs-review",
    text: "In what state will people be resurrected on the Day of Judgment?",
    options: [
      { value: "barefoot", label: "Barefoot, naked, and uncircumcised" },
      { value: "clothed", label: "Fully clothed in their burial shrouds" },
      { value: "spiritual", label: "As spiritual beings without physical bodies" },
      { value: "aged", label: "In the state of their old age regardless of when they died" },
    ],
    correctAnswer: "barefoot",
    explanation:
      "People will be resurrected barefoot, naked, and uncircumcised, returning to their original created state.",
    reference:
      "The Prophet (PBUH) said: 'The people will be gathered on the Day of Resurrection barefooted, naked, and uncircumcised.'",
    source: "Sahih al-Bukhari 3349",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-072",
    evidenceStatus: "needs-review",
    text: "How long will the Day of Resurrection last according to Islamic tradition?",
    options: [
      { value: "50000", label: "50,000 years" },
      { value: "1000", label: "1,000 years" },
      { value: "24", label: "24 hours like a normal day" },
      { value: "unknown", label: "Its length is not specified in Islamic sources" },
    ],
    correctAnswer: "50000",
    explanation:
      "According to Islamic tradition, the Day of Resurrection will last for 50,000 years by the measure of this world. This extended period will accommodate the judgment of all humanity and other events of that Day.",
    reference:
      "Allah says in the Quran: 'The angels and the Spirit will ascend to Him during a Day the extent of which is fifty thousand years.'",
    source: "Quran 70:4",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-073",
    evidenceStatus: "needs-review",
    text: "What is the 'special rain' that will precede the resurrection of bodies?",
    options: [
      { value: "water_life", label: "A rain like men's sperm from which bodies will grow" },
      { value: "acid", label: "An acidic rain that will dissolve the earth" },
      { value: "light", label: "A rain of light that will illuminate the graves" },
      { value: "symbolic", label: "It is symbolic and not a literal rain" },
    ],
    correctAnswer: "water_life",
    explanation:
      "According to hadith, Allah will send down a special rain like men's sperm (or seed discharge) from which the bodies of the deceased will grow, similar to how plants grow from seeds.",
    reference:
      "The Prophet (PBUH) said: 'Between the two blowings of the Trumpet there will be forty.' They said, 'O Abu Hurairah! Forty days?' He said, 'I refuse to say.' They said, 'Forty years?' He said, 'I refuse to say.' They said, 'Forty months?' He said, 'I refuse to say.' 'Then Allah will send water from the sky and they will grow like vegetables grow...'",
    source: "Sahih al-Bukhari 4935",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-074",
    evidenceStatus: "needs-review",
    text: "What will happen to the earth on the Day of Resurrection?",
    options: [
      { value: "flat", label: "It will be flattened with no landmarks" },
      { value: "mountains", label: "Mountains will become taller and more imposing" },
      { value: "water", label: "It will be completely covered with water" },
      { value: "unchanged", label: "It will remain unchanged from its current state" },
    ],
    correctAnswer: "flat",
    explanation:
      "On the Day of Resurrection, the earth will be transformed into a flat, level plain with no landmarks, mountains, or valleys. This new earth will be the setting for the gathering and judgment of all humanity.",
    reference:
      "Allah says in the Quran: 'And they ask you about the mountains, so say, 'My Lord will blow them away with a blast. And He will leave it [the earth] a level plain; You will not see therein a depression or an elevation.'",
    source: "Quran 20:105-107",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-075",
    evidenceStatus: "needs-review",
    text: "What is the 'Nafkh al-Sur' mentioned in relation to the Day of Resurrection?",
    options: [
      { value: "trumpet", label: "The blowing of the Trumpet by Angel Israfil" },
      { value: "wind", label: "A strong wind that will blow over the earth" },
      { value: "light", label: "A burst of light from the heavens" },
      { value: "voice", label: "Allah's voice calling all creation" },
    ],
    correctAnswer: "trumpet",
    explanation:
      "'Nafkh al-Sur' refers to the blowing of the Trumpet (or Horn) by the Angel Israfil. There will be multiple blows: one causing all creatures to fall unconscious or die (except whom Allah wills), and another causing resurrection and gathering for judgment.",
    reference:
      "Allah says in the Quran: 'And the Horn will be blown, and whoever is in the heavens and whoever is on the earth will fall dead except whom Allah wills. Then it will be blown again, and at once they will be standing, looking on.'",
    source: "Quran 39:68",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-076",
    evidenceStatus: "needs-review",
    text: "What is the 'Hashr' (Gathering) that will occur after resurrection?",
    options: [
      { value: "gathering", label: "The gathering of all humanity on a vast plain for judgment" },
      { value: "selection", label: "The selection of only the righteous for judgment" },
      { value: "separation", label: "The immediate separation of people into Paradise and Hell" },
      { value: "symbolic", label: "A symbolic concept representing spiritual awakening" },
    ],
    correctAnswer: "gathering",
    explanation:
      "Al-Hashr refers to the gathering of all humanity, from the first to the last, on a vast plain for judgment. People will be gathered barefoot, naked, and uncircumcised, returning to their original created state.",
    reference:
      "Allah says in the Quran: 'Say, 'Indeed, the former and the latter peoples will surely be gathered together for the appointment of a known Day.'",
    source: "Quran 56:49-50",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-077",
    evidenceStatus: "needs-review",
    text: "What will be the condition of the sun on the Day of Resurrection?",
    options: [
      { value: "close", label: "It will be brought close to people's heads" },
      { value: "extinguished", label: "It will be extinguished completely" },
      { value: "cool", label: "It will become cool and comfortable" },
      { value: "normal", label: "It will remain in its normal position" },
    ],
    correctAnswer: "close",
    explanation:
      "On the Day of Resurrection, the sun will be brought extremely close to people's heads, causing intense heat and distress. People will sweat according to their deeds, with some sweating to their ankles and others to their necks.",
    reference:
      "The Prophet (PBUH) said: 'On the Day of Resurrection, the sun will come so close to people that it will be at a distance of only one mile. People will sweat according to their deeds, the sweat reaching up to their ankles, or knees, or waists, or collarbones.' And he pointed to his mouth, meaning some would be submerged in sweat.",
    source: "Sahih al-Bukhari 6532",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-078",
    evidenceStatus: "needs-review",
    text: "What is the concept of 'Ba'th' in relation to the Day of Resurrection?",
    options: [
      { value: "resurrection", label: "The physical resurrection of bodies from graves" },
      { value: "judgment", label: "The judgment of deeds" },
      { value: "punishment", label: "The punishment of sinners" },
      { value: "reward", label: "The rewarding of the righteous" },
    ],
    correctAnswer: "resurrection",
    explanation:
      "'Ba'th' refers specifically to the physical resurrection of bodies from graves. It is the process by which Allah will recreate and restore human bodies, reuniting them with their souls for the Day of Judgment.",
    reference:
      "Allah says in the Quran: 'And he [man] presents for Us an example and forgets his [own] creation. He says, 'Who will give life to bones while they are disintegrated?' Say, 'He will give them life who produced them the first time; and He is, of all creation, Knowing.'",
    source: "Quran 36:78-79",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-079",
    evidenceStatus: "needs-review",
    text: "What is the 'Nushur' mentioned in relation to the Day of Resurrection?",
    options: [
      { value: "rising", label: "The rising of people from their graves" },
      { value: "gathering", label: "The gathering of people for judgment" },
      { value: "judgment", label: "The judgment itself" },
      { value: "reward", label: "The distribution of rewards and punishments" },
    ],
    correctAnswer: "rising",
    explanation:
      "'Nushur' refers to the rising or emergence of people from their graves after resurrection. It is closely related to 'Ba'th' (resurrection) and precedes 'Hashr' (gathering).",
    reference:
      "Allah says in the Quran: 'And it is He who made for you the night as clothing and sleep [a means for] rest and has made the day a resurrection (nushur).'",
    source: "Quran 25:47",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-080",
    evidenceStatus: "needs-review",
    text: "At what age will people be resurrected according to Islamic tradition?",
    options: [
      { value: "33", label: "At the age of 33 years" },
      { value: "death", label: "At the age they were when they died" },
      { value: "40", label: "At the age of 40 years" },
      { value: "prime", label: "At their physical prime, whatever age that was" },
    ],
    correctAnswer: "33",
    explanation:
      "According to hadith, people will be resurrected at the age of 33 years, regardless of the age at which they died. This is considered the prime of youth and strength.",
    reference:
      "The Prophet (PBUH) said: 'The people of Paradise will enter Paradise hairless (having no hair on their bodies), beardless, with kohl on their eyes, aged thirty-three years.'",
    source: "Narrated in Sunan al-Tirmidhi and authenticated by others",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-081",
    evidenceStatus: "needs-review",
    text: "What is the 'Great Intercession' (al-Shafa'ah al-Uzma) that will occur on the Day of Resurrection?",
    options: [
      { value: "muhammad", label: "Prophet Muhammad's intercession to begin the judgment process" },
      { value: "angels", label: "Angels interceding for all believers" },
      { value: "prophets", label: "All prophets interceding equally for humanity" },
      { value: "automatic", label: "An automatic process with no intercessor" },
    ],
    correctAnswer: "muhammad",
    explanation:
      "The 'Great Intercession' (al-Shafa'ah al-Uzma) refers to Prophet Muhammad's special intercession on the Day of Resurrection. When people are suffering from the long wait and harsh conditions, they will go to various prophets seeking intercession, but all will defer until they reach Muhammad (PBUH), who will intercede with Allah to begin the judgment process.",
    reference:
      "The Prophet (PBUH) described a long hadith about the Day of Resurrection where people will go to Adam, then Noah, then Abraham, then Moses, then Jesus, all of whom will defer, until they come to Muhammad who will say: 'I am for it (the intercession).'",
    source: "Sahih al-Bukhari 7510",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },
  {
    id: "question-082",
    evidenceStatus: "needs-review",
    text: "What will happen to the earth and mountains during the events of resurrection?",
    options: [
      { value: "crushed", label: "The mountains will be crushed and the earth will be completely changed" },
      { value: "sinking", label: "The mountains will sink into the earth" },
      { value: "floating", label: "The mountains will float in the air like clouds" },
      { value: "unchanged", label: "They will remain unchanged" },
    ],
    correctAnswer: "crushed",
    explanation:
      "According to the Quran, the mountains will be crushed to dust, becoming like scattered wool or carded cotton, and the earth will be completely changed into a new earth. The current earth and heavens will be destroyed and replaced.",
    reference:
      "Allah says in the Quran: 'And the mountains will be like wool, fluffed up.' And: 'On the Day when the earth will be changed to another earth, and so will be the heavens.'",
    source: "Quran 101:5 and 14:48",
    points: 5,
    category: "knowledge",
    stage: "resurrection",
  },

  // Judgment Questions
  {
    id: "question-083",
    evidenceStatus: "needs-review",
    text: "What is the Mizan mentioned in relation to the Day of Judgment?",
    options: [
      { value: "scales", label: "The scales that will weigh people's deeds" },
      { value: "book", label: "The book of deeds given to each person" },
      { value: "bridge", label: "The bridge over Hellfire" },
      { value: "gate", label: "The gate to Paradise" },
    ],
    correctAnswer: "scales",
    explanation:
      "The Mizan refers to the scales of justice that will weigh people's good and bad deeds on the Day of Judgment.",
    reference:
      "Allah says in the Quran: 'And We place the scales of justice for the Day of Resurrection, so no soul will be treated unjustly at all.'",
    source: "Quran 21:47",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-084",
    evidenceStatus: "needs-review",
    text: "What is the Sirat mentioned in relation to the Day of Judgment?",
    options: [
      { value: "bridge", label: "A bridge over Hellfire that everyone must cross" },
      { value: "path", label: "The straight path of Islam in this life" },
      { value: "court", label: "The divine court where judgment takes place" },
      { value: "book", label: "Another name for the book of deeds" },
    ],
    correctAnswer: "bridge",
    explanation:
      "The Sirat is described as a bridge over Hellfire that everyone must cross to reach Paradise. Its crossing will be easy for the righteous but difficult for the sinful.",
    reference:
      "The Prophet (PBUH) described the Sirat as 'sharper than a sword and thinner than a hair' in various hadith.",
    source: "Mentioned in Sahih al-Bukhari and Sahih Muslim",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-085",
    evidenceStatus: "needs-review",
    text: "What is the purpose of fasting in Ramadan?",
    options: [
      { value: "taqwa", label: "To attain Taqwa (God-consciousness)" },
      { value: "health", label: "For health benefits only" },
      { value: "tradition", label: "To follow tradition" },
      { value: "social", label: "For social solidarity" },
    ],
    correctAnswer: "taqwa",
    explanation: "The primary purpose of fasting in Ramadan is to attain Taqwa (God-consciousness and righteousness).",
    reference:
      "Allah says in the Quran: 'O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous (attain Taqwa).'",
    source: "Quran 2:183",
    points: 5,
    category: "worship",
    stage: "judgment",
  },
  {
    id: "question-086",
    evidenceStatus: "needs-review",
    text: "What is the 'Book of Deeds' that will be presented on the Day of Judgment?",
    options: [
      { value: "record", label: "A record of all one's actions, words, and intentions in life" },
      { value: "summary", label: "A summary of only major sins and good deeds" },
      { value: "symbolic", label: "A symbolic representation, not a literal book" },
      { value: "collective", label: "A collective record for all humanity, not individual" },
    ],
    correctAnswer: "record",
    explanation:
      "The Book of Deeds is a comprehensive record of everything a person did, said, or intended throughout their life. Nothing, no matter how small, is omitted from this record. On the Day of Judgment, each person will receive their book either in their right hand (indicating success) or in their left hand or behind their back (indicating failure).",
    reference:
      "Allah says in the Quran: 'And the record [of deeds] will be placed [open], and you will see the criminals fearful of what is in it, and they will say, 'Oh, woe to us! What is this book that leaves nothing small or great except that it has enumerated it?' And they will find what they did present [before them]. And your Lord does injustice to no one.'",
    source: "Quran 18:49",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-087",
    evidenceStatus: "needs-review",
    text: "How will people receive their Book of Deeds on the Day of Judgment?",
    options: [
      { value: "right_left", label: "In their right hand (success) or left hand/behind back (failure)" },
      { value: "all_same", label: "Everyone will receive it in the same way" },
      { value: "prophets", label: "Through prophets who will distribute them" },
      { value: "angels", label: "From angels according to one's social status" },
    ],
    correctAnswer: "right_left",
    explanation:
      "On the Day of Judgment, people will receive their Book of Deeds either in their right hand (indicating success and Paradise) or in their left hand or behind their back (indicating failure and Hellfire). This is mentioned in multiple places in the Quran.",
    reference:
      "Allah says in the Quran: 'Then as for he who is given his record in his right hand, he will say, 'Here, read my record!' Indeed, I was certain that I would be meeting my account. So he will be in a pleasant life... But as for he who is given his record in his left hand, he will say, 'Oh, I wish I had not been given my record.'",
    source: "Quran 69:19-25",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-088",
    evidenceStatus: "needs-review",
    text: "What is the 'Haud' (Pool) of the Prophet Muhammad (PBUH) mentioned in relation to the Day of Judgment?",
    options: [
      { value: "pool", label: "A pool where believers will drink before entering Paradise" },
      { value: "metaphor", label: "A metaphor for the Prophet's teachings" },
      { value: "river", label: "A river flowing through Hell" },
      { value: "lake", label: "A lake where people will be cleansed of sins" },
    ],
    correctAnswer: "pool",
    explanation:
      "The Haud (Pool) of the Prophet Muhammad (PBUH) is a literal pool or basin where believers will drink before entering Paradise. Its water is described as being whiter than milk, sweeter than honey, and more fragrant than musk. Drinking from it will quench thirst forever, and those who drink from it will never be thirsty again.",
    reference:
      "The Prophet (PBUH) said: 'My Haud (pool) is the distance of a month's journey; its water is whiter than milk, its fragrance is better than musk, and its drinking cups are (as numerous) as the stars of the sky; whoever drinks from it will never be thirsty again.'",
    source: "Sahih al-Bukhari 6579",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-089",
    evidenceStatus: "needs-review",
    text: "What parts of the body will testify against a person on the Day of Judgment?",
    options: [
      { value: "all", label: "Hands, feet, skin, and all other limbs" },
      { value: "tongue", label: "Only the tongue" },
      { value: "heart", label: "Only the heart" },
      { value: "none", label: "No body parts will testify; only angels will testify" },
    ],
    correctAnswer: "all",
    explanation:
      "On the Day of Judgment, a person's own body parts including hands, feet, skin, and other limbs will testify against them regarding what they did in the worldly life. This testimony will be a witness that the person cannot deny.",
    reference:
      "Allah says in the Quran: 'On the Day when their tongues, their hands, and their feet will bear witness against them as to what they used to do.' And: 'Until, when they reach it, their hearing and their eyes and their skins will testify against them of what they used to do.'",
    source: "Quran 24:24 and 41:20",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-090",
    evidenceStatus: "needs-review",
    text: "What is the 'Day of Reckoning' (Yawm al-Hisab) in Islamic belief?",
    options: [
      { value: "accounting", label: "The day when all deeds will be accounted for" },
      { value: "punishment", label: "The day of punishment only" },
      { value: "reward", label: "The day of reward only" },
      { value: "symbolic", label: "A symbolic concept with no literal meaning" },
    ],
    correctAnswer: "accounting",
    explanation:
      "The 'Day of Reckoning' (Yawm al-Hisab) refers to the day when Allah will call all people to account for their deeds. Every action, word, and intention will be examined and judged. This accounting will be comprehensive and just, with nothing overlooked.",
    reference:
      "Allah says in the Quran: 'Indeed, to Us is their return. Then indeed, upon Us is their account.' And: 'And fear a Day when you will be returned to Allah. Then every soul will be compensated for what it earned, and they will not be treated unjustly.'",
    source: "Quran 88:25-26 and 2:281",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-091",
    evidenceStatus: "needs-review",
    text: "What types of intercession (Shafa'ah) will be permitted on the Day of Judgment?",
    options: [
      { value: "multiple", label: "Multiple types including the Prophet's intercession for believers" },
      { value: "none", label: "No intercession will be permitted" },
      { value: "all", label: "Intercession will be permitted for everyone, including disbelievers" },
      { value: "automatic", label: "Intercession will be automatic without request" },
    ],
    correctAnswer: "multiple",
    explanation:
      "Multiple types of intercession will be permitted on the Day of Judgment, but only with Allah's permission. These include: the Great Intercession by Prophet Muhammad (PBUH) to begin the judgment, intercession for believers to enter Paradise, intercession for raising ranks in Paradise, intercession for those who deserve Hellfire to be saved from it, and intercession for lessening punishment for some in Hellfire.",
    reference:
      "Allah says in the Quran: 'Who is it that can intercede with Him except by His permission?' And the Prophet (PBUH) said: 'My intercession will be for those of my Ummah who committed major sins.'",
    source: "Quran 2:255 and Sunan Abu Dawud 4739",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-092",
    evidenceStatus: "needs-review",
    text: "What will be the first deed judged on the Day of Judgment?",
    options: [
      { value: "prayer", label: "Prayer (Salah)" },
      { value: "faith", label: "Faith (Iman)" },
      { value: "charity", label: "Charity (Zakat)" },
      { value: "fasting", label: "Fasting (Sawm)" },
    ],
    correctAnswer: "prayer",
    explanation:
      "According to hadith, the first deed that will be judged on the Day of Judgment is prayer (Salah). If one's prayers are sound, the rest of their deeds will be examined favorably. If their prayers are deficient, the rest of their deeds may be rejected.",
    reference:
      "The Prophet (PBUH) said: 'The first thing that will be judged among a person's deeds on the Day of Resurrection is the prayer. If it is sound, then the rest of his deeds will be sound. And if it is bad, then the rest of his deeds will be bad.'",
    source: "Sunan al-Tirmidhi 413",
    points: 5,
    category: "worship",
    stage: "judgment",
  },
  {
    id: "question-093",
    evidenceStatus: "needs-review",
    text: "What is the significance of having one's book of deeds given in the right hand?",
    options: [
      { value: "paradise", label: "It indicates success and entrance to Paradise" },
      { value: "test", label: "It means one will face further tests" },
      { value: "purgatory", label: "It means one will go to a middle place between Paradise and Hell" },
      { value: "random", label: "It has no significance; the hand is randomly chosen" },
    ],
    correctAnswer: "paradise",
    explanation:
      "Receiving one's book of deeds in the right hand on the Day of Judgment is a sign of success and indicates that the person will enter Paradise. It means their good deeds have outweighed their bad deeds, and they have been forgiven and accepted by Allah.",
    reference:
      "Allah says in the Quran: 'Then as for he who is given his record in his right hand, He will be judged with an easy account, And return to his people in happiness.'",
    source: "Quran 84:7-9",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-094",
    evidenceStatus: "needs-review",
    text: "What will be the currency or measure of value on the Day of Judgment?",
    options: [
      { value: "deeds", label: "Good deeds (Hasanat)" },
      { value: "wealth", label: "Worldly wealth accumulated" },
      { value: "status", label: "Social status and position" },
      { value: "knowledge", label: "Knowledge acquired" },
    ],
    correctAnswer: "deeds",
    explanation:
      "On the Day of Judgment, the only currency or measure of value will be good deeds (Hasanat). Worldly wealth, status, and lineage will be of no benefit unless they were used to perform good deeds. People will even exchange hasanat to settle disputes from the worldly life.",
    reference:
      "The Prophet (PBUH) said: 'Do you know who is the bankrupt?' They said: 'The bankrupt among us is one who has neither money nor property.' He said: 'The bankrupt of my Ummah is the one who comes on the Day of Resurrection with prayer, fasting, and zakah, but he comes having insulted this one, slandered that one, consumed the wealth of this one, shed the blood of that one, and beaten this one. So this one will be given from his hasanat (good deeds) and that one will be given from his hasanat. And if his hasanat are exhausted before he clears what he owes, some of their sins will be taken and cast upon him, then he will be cast into the Fire.'",
    source: "Sahih Muslim 2581",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },
  {
    id: "question-095",
    evidenceStatus: "needs-review",
    text: "What is the 'Mawqif' mentioned in relation to the Day of Judgment?",
    options: [
      { value: "standing", label: "The place of standing where people await judgment" },
      { value: "bridge", label: "Another name for the Sirat bridge" },
      { value: "scales", label: "Another name for the Mizan (scales)" },
      { value: "gate", label: "The gate to Paradise" },
    ],
    correctAnswer: "standing",
    explanation:
      "The 'Mawqif' refers to the place of standing where all of humanity will gather and wait for judgment to begin. People will stand for a very long time, experiencing great distress due to the crowding, heat, and anxiety while waiting for the judgment to begin.",
    reference:
      "Allah says in the Quran: 'On the Day when mankind will stand before the Lord of the worlds.' And the Prophet (PBUH) described the standing on the Day of Judgment where people will sweat according to their deeds.",
    source: "Quran 83:6 and various hadith collections",
    points: 5,
    category: "knowledge",
    stage: "judgment",
  },

  // Final Destination Questions
  {
    id: "question-096",
    evidenceStatus: "needs-review",
    text: "What is the highest level of Paradise called?",
    options: [
      { value: "firdaus", label: "Jannat al-Firdaus" },
      { value: "adn", label: "Jannat al-Adn (Garden of Eden)" },
      { value: "naim", label: "Jannat al-Naim (Garden of Delight)" },
      { value: "khulud", label: "Jannat al-Khulud (Garden of Immortality)" },
    ],
    correctAnswer: "firdaus",
    explanation: "Jannat al-Firdaus is considered the highest level of Paradise, directly beneath the Throne of Allah.",
    reference:
      "The Prophet (PBUH) said: 'When you ask Allah for Paradise, ask Him for Firdaus, for it is the highest part of Paradise and at its middle and from it flow the rivers of Paradise.'",
    source: "Sahih al-Bukhari 2790",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-097",
    evidenceStatus: "needs-review",
    text: "According to Islamic belief, what is the greatest blessing for the people of Paradise?",
    options: [
      { value: "vision", label: "Seeing Allah (the beatific vision)" },
      { value: "luxury", label: "Eternal luxury and comfort" },
      { value: "youth", label: "Eternal youth and health" },
      { value: "reunion", label: "Reunion with loved ones" },
    ],
    correctAnswer: "vision",
    explanation:
      "The greatest blessing for the people of Paradise will be seeing Allah (the beatific vision), a joy that surpasses all other pleasures of Paradise.",
    reference: "Allah says in the Quran: '[Some] faces, that Day, will be radiant, looking at their Lord.'",
    source: "Quran 75:22-23",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-098",
    evidenceStatus: "needs-review",
    text: "How many levels or gates does Paradise have according to Islamic tradition?",
    options: [
      { value: "eight", label: "Eight levels or gates" },
      { value: "seven", label: "Seven levels or gates" },
      { value: "four", label: "Four levels or gates" },
      { value: "hundred", label: "One hundred levels or gates" },
    ],
    correctAnswer: "eight",
    explanation:
      "According to authentic hadith, Paradise has eight gates or levels. Each gate is designated for people who excelled in particular acts of worship or good deeds. For example, one gate is for those who excelled in prayer, another for those who excelled in charity, etc.",
    reference:
      "The Prophet (PBUH) said: 'Whoever spends a pair of something in Allah's cause will be called from the gates of Paradise: O servant of Allah, this is good. Whoever is among the people who pray, he will be called from the gate of prayer. Whoever is among the people of jihad, he will be called from the gate of jihad. Whoever is among the people who give charity, he will be called from the gate of charity. Whoever is among the people who fast, he will be called from the gate of fasting, the gate of Rayyan.'",
    source: "Sahih al-Bukhari 1897 and Sahih Muslim 1027",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-099",
    evidenceStatus: "needs-review",
    text: "Are Paradise and Hellfire eternal according to Islamic belief?",
    options: [
      { value: "both", label: "Both Paradise and Hellfire are eternal" },
      { value: "paradise", label: "Only Paradise is eternal, Hellfire will end" },
      { value: "hell", label: "Only Hellfire is eternal, Paradise will end" },
      { value: "neither", label: "Neither is eternal, both will end eventually" },
    ],
    correctAnswer: "both",
    explanation:
      "According to the majority view in Islamic theology, both Paradise and Hellfire are eternal and will never cease to exist. The inhabitants of Paradise will dwell therein forever, and those condemned to eternity in Hellfire will remain there forever. However, some sinful believers may enter Hellfire temporarily before eventually entering Paradise.",
    reference:
      "Allah says in the Quran regarding Paradise: 'Indeed, those who have believed and done righteous deeds - they will have the Gardens of Paradise as a lodging, wherein they abide eternally. They will not desire from it any transfer.' And regarding Hellfire: 'Indeed, Allah has cursed the disbelievers and prepared for them a Blaze. Abiding therein forever, they will not find a protector or a helper.'",
    source: "Quran 18:107-108 and 33:64-65",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-100",
    evidenceStatus: "needs-review",
    text: "Who will enter Paradise without being subject to judgment or punishment?",
    options: [
      {
        value: "seventy",
        label: "Seventy thousand (or more) who never sought ruqyah, cauterization, or believed in omens",
      },
      { value: "prophets", label: "Only the prophets and messengers" },
      { value: "martyrs", label: "Only martyrs who died in battle" },
      { value: "nobody", label: "Nobody - everyone must undergo judgment" },
    ],
    correctAnswer: "seventy",
    explanation:
      "According to authentic hadith, seventy thousand people (or more) from the Prophet's nation will enter Paradise without being held for account or experiencing punishment. These are people who never sought ruqyah (spiritual healing from others), never had themselves cauterized, never took omens, and relied completely upon their Lord.",
    reference:
      "The Prophet (PBUH) said: 'Seventy thousand of my nation will enter Paradise without reckoning; they are those who do not use ruqyah, do not believe in bad omens, do not get themselves cauterized, and upon their Lord they rely.'",
    source: "Sahih al-Bukhari 5705 and Sahih Muslim 220",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-101",
    evidenceStatus: "needs-review",
    text: "What is the description of the rivers in Paradise according to the Quran?",
    options: [
      { value: "four", label: "Four types: water, milk, wine (non-intoxicating), and honey" },
      { value: "two", label: "Two types: water and milk only" },
      { value: "seven", label: "Seven types representing seven virtues" },
      { value: "countless", label: "Countless types that change according to wishes" },
    ],
    correctAnswer: "four",
    explanation:
      "According to the Quran, there are four types of rivers in Paradise: rivers of water that never changes in taste, rivers of milk whose taste never changes, rivers of wine (that is non-intoxicating and delicious to those who drink it), and rivers of pure honey.",
    reference:
      "Allah says in the Quran: 'The description of Paradise which the righteous are promised: therein are rivers of water that never changes, rivers of milk whose taste never changes, rivers of wine delicious to those who drink, and rivers of purified honey. And for them therein is every [kind of] fruit and forgiveness from their Lord.'",
    source: "Quran 47:15",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-102",
    evidenceStatus: "needs-review",
    text: "What are the 'Hur al-'Ayn' mentioned in descriptions of Paradise?",
    options: [
      { value: "companions", label: "Fair companions with beautiful eyes created for Paradise" },
      { value: "angels", label: "Angels assigned to serve the people of Paradise" },
      { value: "children", label: "Children born in Paradise" },
      { value: "plants", label: "Special flowering plants in the gardens of Paradise" },
    ],
    correctAnswer: "companions",
    explanation:
      "The 'Hur al-'Ayn' are fair companions with beautiful, wide eyes that Allah has created as a blessing for the people of Paradise. They are mentioned in several places in the Quran as one of the delights prepared for the believers in Paradise.",
    reference:
      "Allah says in the Quran: 'And [for them are] fair women with large, [beautiful] eyes, the likenesses of pearls well-protected, as reward for what they used to do.'",
    source: "Quran 56:22-24",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-103",
    evidenceStatus: "needs-review",
    text: "How many levels does Hellfire have according to Islamic tradition?",
    options: [
      { value: "seven", label: "Seven levels" },
      { value: "four", label: "Four levels" },
      { value: "three", label: "Three levels" },
      { value: "nine", label: "Nine levels" },
    ],
    correctAnswer: "seven",
    explanation:
      "According to Islamic tradition, Hellfire has seven levels or gates, with each level having a different intensity of punishment depending on the severity of sins. The lowest level, called Jahannam, is for sinful believers who will eventually be released, while the deepest and most severe level is reserved for the hypocrites.",
    reference:
      "Allah says in the Quran: 'It [Hellfire] has seven gates; for each gate is a portion [of them] designated.'",
    source: "Quran 15:44",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-104",
    evidenceStatus: "needs-review",
    text: "According to Islamic belief, who will eventually leave Hellfire and enter Paradise?",
    options: [
      { value: "believers", label: "Believers who committed major sins and entered Hellfire" },
      { value: "all", label: "All people in Hellfire will eventually enter Paradise" },
      { value: "nobody", label: "Nobody will ever leave Hellfire once they enter it" },
      { value: "random", label: "People chosen randomly by Allah's mercy" },
    ],
    correctAnswer: "believers",
    explanation:
      "According to Islamic belief, believers who committed major sins and were not forgiven may enter Hellfire for a period of purification. However, anyone who had even an atom's weight of faith in their heart will eventually be removed from Hellfire and admitted to Paradise, either through intercession or Allah's mercy.",
    reference:
      "The Prophet (PBUH) said: 'Whoever said 'There is no god but Allah' and has in his heart good equal to the weight of a barley grain will be taken out of Hell. Whoever said 'There is no god but Allah' and has in his heart good equal to the weight of a wheat grain will be taken out of Hell. Whoever said 'There is no god but Allah' and has in his heart good equal to the weight of an atom will be taken out of Hell.'",
    source: "Sahih al-Bukhari 44",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-105",
    evidenceStatus: "needs-review",
    text: "What is the first thing the people of Paradise will eat when they enter it?",
    options: [
      { value: "fish_liver", label: "The caudate (extra) lobe of a fish liver" },
      { value: "fruit", label: "The fruits hanging low within their reach" },
      { value: "honey", label: "Pure honey from the rivers of Paradise" },
      { value: "bread", label: "Special bread prepared by angels" },
    ],
    correctAnswer: "fish_liver",
    explanation:
      "According to authentic hadith, the first food that the people of Paradise will eat is the caudate (extra) lobe of a fish liver. This specific detail was mentioned by the Prophet Muhammad (PBUH) when asked about the first meal in Paradise.",
    reference:
      "The Prophet (PBUH) was asked: 'What will be the first food the people of Paradise will eat?' He replied: 'The caudate (extra) lobe of a fish liver.'",
    source: "Sahih Muslim 2792",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-106",
    evidenceStatus: "needs-review",
    text: "What type of speech will be heard in Paradise according to the Quran?",
    options: [
      { value: "peace", label: "Only 'Peace' (Salam) and no vain or sinful speech" },
      { value: "anything", label: "Any kind of speech without restrictions" },
      { value: "prayers", label: "Only prayers and glorification of Allah" },
      { value: "silent", label: "There will be no speech, only telepathic communication" },
    ],
    correctAnswer: "peace",
    explanation:
      "According to the Quran, in Paradise there will be no vain or sinful speech. The inhabitants will hear only good, pure words of peace (Salam). This reflects the perfect harmony and tranquility of Paradise where nothing hurtful or disturbing exists.",
    reference:
      "Allah says in the Quran: 'They will not hear therein ill speech or commission of sin - Only a saying: 'Peace, peace.'' And: 'No ill speech will they hear therein, nor any falsehood.'",
    source: "Quran 56:25-26 and 78:35",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
  {
    id: "question-107",
    evidenceStatus: "needs-review",
    text: "What is the soil of Paradise described as in Islamic tradition?",
    options: [
      { value: "musk", label: "Pure musk (fragrant substance)" },
      { value: "gold", label: "Gold and silver dust" },
      { value: "saffron", label: "Saffron-colored earth" },
      { value: "crystal", label: "Crystals and pearls" },
    ],
    correctAnswer: "musk",
    explanation:
      "According to authentic hadith, the soil of Paradise is described as being made of pure musk, which is a highly fragrant substance. This indicates the beautiful scent that will permeate Paradise and adds to its sensory delights.",
    reference: "The Prophet (PBUH) said: 'The soil of Paradise is pure musk.'",
    source: "Sahih Muslim 2834",
    points: 5,
    category: "knowledge",
    stage: "destination",
  },
]


// Fail fast during development/build if the authored question bank is malformed.
const questionBankErrors = validateQuestionBank(questions)
if (questionBankErrors.length > 0) {
  throw new Error(`Invalid Barzaq question bank:\n${questionBankErrors.join("\n")}`)
}
