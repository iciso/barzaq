"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Book } from "lucide-react"

export function EducationalModal() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="absolute top-4 left-4 z-10 bg-slate-800/50 hover:bg-slate-700/50 border-amber-600/50"
          aria-label="Learn more about Islamic afterlife concepts"
        >
          <Book className="h-5 w-5 text-amber-500" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-hidden bg-slate-800 text-white border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-2xl text-amber-500">Islamic Afterlife Journey</DialogTitle>
          <DialogDescription className="text-slate-300">
            Learn about the stages of the afterlife journey in Islamic belief.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="death" className="w-full">
          <TabsList className="grid grid-cols-4 bg-slate-700">
            <TabsTrigger value="death">Death</TabsTrigger>
            <TabsTrigger value="grave">The Grave</TabsTrigger>
            <TabsTrigger value="resurrection">Resurrection</TabsTrigger>
            <TabsTrigger value="judgment">Judgment</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[50vh] mt-4 pr-4">
            <TabsContent value="death" className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Sakaratul Mawt (Moment of Death)</h3>
                <p>
                  In Islamic belief, death occurs when the Angel of Death (Malak al-Mawt) comes to take the soul. The
                  experience differs for the righteous and the sinful.
                </p>
                <p className="text-sm text-slate-400 italic">
                  "And the intoxication of death will bring the truth; that is what you were trying to avoid." — Quran
                  50:19
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">The Soul's Journey</h3>
                <p>
                  After death, the souls of believers are said to be carried upward through the heavens, while the souls
                  of disbelievers face obstacles. The soul then returns to witness its funeral and burial.
                </p>
                <p>
                  The Prophet Muhammad (PBUH) described how the soul of a believer is carried by angels with sweet
                  fragrances, while the soul of a disbeliever is carried with foul odors.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Witnessing the Funeral</h3>
                <p>
                  According to Islamic tradition, the deceased can hear the footsteps of those who attended the funeral
                  as they depart. The soul is aware of what happens after death.
                </p>
                <p className="text-sm text-slate-400 italic">
                  "The deceased hears the beating of their sandals when they depart (after burial)." — Sahih al-Bukhari
                  1338
                </p>
              </div>
            </TabsContent>

            <TabsContent value="grave" className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">The Questioning in the Grave</h3>
                <p>
                  After burial, the deceased is visited by two angels named Munkar and Nakir who question the person
                  about their faith.
                </p>
                <p>The three fundamental questions typically asked are:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Who is your Lord? (Man Rabbuka?)</li>
                  <li>What is your religion? (Ma Deenuka?)</li>
                  <li>Who is this man who was sent among you? (referring to Prophet Muhammad)</li>
                </ul>
                <p className="text-sm text-slate-400 italic">
                  "When the deceased is laid in his grave, he hears the footsteps of those who attended his funeral as
                  they depart. Then two angels come to him..." — Sahih al-Bukhari 1374
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Barzakh - The Intermediate State</h3>
                <p>
                  Barzakh refers to the intermediate state or barrier between death and resurrection, where souls reside
                  until the Day of Judgment.
                </p>
                <p>
                  During this time, the soul experiences a foretaste of either the pleasures of Paradise or the
                  punishment of Hellfire, depending on one's faith and deeds in worldly life.
                </p>
                <p className="text-sm text-slate-400 italic">
                  "And behind them is a barrier (barzakh) until the Day they are resurrected." — Quran 23:100
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Signs of the Hour</h3>
                <p>
                  Before the Day of Resurrection, there will be major and minor signs. Minor signs include moral decay
                  and social changes, while major signs include:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>The appearance of the Dajjal (Antichrist)</li>
                  <li>The return of Prophet Isa (Jesus)</li>
                  <li>The rising of the sun from the west</li>
                  <li>The appearance of Gog and Magog</li>
                  <li>The Beast of the Earth</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="resurrection" className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Yawm al-Qiyamah (Day of Resurrection)</h3>
                <p>
                  The Day of Resurrection will begin with the blowing of the Trumpet (Sur) by the Angel Israfil. The
                  first blow will cause all creatures to fall unconscious, followed by a second blow that will resurrect
                  all souls.
                </p>
                <p className="text-sm text-slate-400 italic">
                  "And the Horn will be blown, and whoever is in the heavens and whoever is on the earth will fall dead
                  except whom Allah wills. Then it will be blown again, and at once they will be standing, looking on."
                  — Quran 39:68
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">The Gathering (Hashr)</h3>
                <p>
                  After resurrection, all of humanity will be gathered on a vast plain for judgment. People will be
                  barefoot, naked, and uncircumcised, returning to their original created state.
                </p>
                <p>
                  The sun will be brought close, causing intense heat and distress. People will sweat according to their
                  deeds, with some sweating to their ankles and others to their necks.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">The Intercession (Shafa'ah)</h3>
                <p>
                  On this day, the Prophet Muhammad (PBUH) will be granted the right of intercession (Shafa'ah) to begin
                  the judgment process. This is known as the Greater Intercession (al-Shafa'ah al-Uzma).
                </p>
                <p>
                  Other forms of intercession will also be granted to prophets, martyrs, scholars, and righteous
                  believers for specific individuals.
                </p>
              </div>
            </TabsContent>

            <TabsContent value="judgment" className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">The Scales (Mizan)</h3>
                <p>
                  The deeds of each person will be weighed on the Scales of Justice (Mizan). Good deeds will be placed
                  on one side and bad deeds on the other.
                </p>
                <p className="text-sm text-slate-400 italic">
                  "And We place the scales of justice for the Day of Resurrection, so no soul will be treated unjustly
                  at all. And if there is [even] the weight of a mustard seed, We will bring it forth. And sufficient
                  are We as accountant." — Quran 21:47
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">The Book of Deeds</h3>
                <p>
                  Each person will receive their book of deeds, either in their right hand (indicating success) or in
                  their left hand or behind their back (indicating failure).
                </p>
                <p className="text-sm text-slate-400 italic">
                  "Then as for he who is given his record in his right hand, He will be judged with an easy account, And
                  return to his people in happiness. But as for he who is given his record behind his back, He will cry
                  out for destruction." — Quran 84:7-11
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">The Bridge (Sirat)</h3>
                <p>
                  All people will have to cross the Sirat, a bridge over Hellfire that is described as being "sharper
                  than a sword and thinner than a hair." The righteous will cross it easily, while the sinful will
                  struggle or fall.
                </p>
                <p>
                  The speed at which people cross the bridge depends on their deeds. Some will cross like lightning,
                  others like the wind, others like birds, and others at walking pace.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">The Final Destination</h3>
                <p>
                  After judgment, people will enter their final destination: either Jannah (Paradise) or Jahannam
                  (Hellfire).
                </p>
                <p>
                  Jannah is described as having gardens beneath which rivers flow, with various levels and blessings.
                  The highest level is Jannat al-Firdaus.
                </p>
                <p>
                  Jahannam is described as a place of severe punishment for those who rejected faith and committed evil.
                  It has various levels of punishment according to one's deeds.
                </p>
                <p className="text-sm text-slate-400 italic">
                  "Indeed, those who have believed and done righteous deeds - they will have the Gardens of Paradise as
                  a lodging, Wherein they abide eternally. They will not desire from it any transfer." — Quran
                  18:107-108
                </p>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
