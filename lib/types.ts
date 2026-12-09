export type GameState = "intro" | "stage" | "question" | "result"

export type AfterlifeStage =
  | "death"
  | "soul_journey"
  | "questioning"
  | "barzakh"
  | "signs"
  | "resurrection"
  | "judgment"
  | "destination"

export interface Question {
  id: string
  text: string
  options: {
    value: string
    label: string
  }[]
  correctAnswer: string
  explanation: string
  reference?: string
  source?: string
  sourceUrl?: string
  evidenceStatus?: "needs-review" | "source-linked" | "reviewed" | "illustrative"
  points: number
  category: "faith" | "worship" | "deeds" | "knowledge"
  stage: AfterlifeStage
}

export interface StageInfo {
  id: AfterlifeStage
  title: string
  description: string
  longDescription: string
  quoteText: string
  quoteSource: string
  icon: string // Lucide icon name
}
