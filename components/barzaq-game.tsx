"use client"

import { useState, useEffect } from "react"
import { questions } from "@/lib/questions"
import { afterlifeStages } from "@/lib/stages"
import type { GameState, AfterlifeStage } from "@/lib/types"
import { QuestionScreen } from "@/components/question-screen"
import { ResultScreen } from "@/components/result-screen"
import { StageScreen } from "@/components/stage-screen"
import { AudioController } from "@/components/audio-controller"
import { VisualEffects } from "@/components/visual-effects"
import { EducationalModal } from "@/components/educational-modal"
import { SettingsModal } from "@/components/settings-modal"
import { JourneyMap } from "@/components/journey-map"
import { ProgressTracker } from "@/components/progress-tracker"
import { DestinationVisualization } from "@/components/destination-visualization"
import { DeathExperienceScene } from "@/components/death-experience-scene"
import { SakaratulMawtSplashScreen } from "@/components/sakaratul-mawt-splash-screen"
import { StageComparisonView } from "@/components/stage-comparison-view"
import { Logo } from "./logo"
import { TextLogo } from "./text-logo"
import { ImanOMeter } from "./iman-o-meter"

export function BarzaqGame() {
  const [gameState, setGameState] = useState<GameState>("stage")
  const [currentStage, setCurrentStage] = useState<AfterlifeStage>("death")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [barakahPoints, setBarakahPoints] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [graveState, setGraveState] = useState<"neutral" | "expanded" | "constricted">("neutral")
  const [lightLevel, setLightLevel] = useState<"dark" | "dim" | "light">("dim")
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [questionCount, setQuestionCount] = useState(10)
  const [showDeathExperience, setShowDeathExperience] = useState(false)
  const [showSakaratulMawtSplash, setShowSakaratulMawtSplash] = useState(true)
  const [showComparison, setShowComparison] = useState(false)
  const [logoLoaded, setLogoLoaded] = useState(false)

  // Check if logo loads correctly
  useEffect(() => {
    const img = new Image()
    img.src = "/logo.png"
    img.onload = () => setLogoLoaded(true)
    img.onerror = () => setLogoLoaded(false)
  }, [])

  // Filter questions for the current stage
  const stageQuestions = questions.filter((q) => q.stage === currentStage)

  // Get current question
  const currentQuestion = stageQuestions[currentQuestionIndex]

  // Get current stage info
  const stageInfo = afterlifeStages.find((s) => s.id === currentStage)

  // Calculate total possible points
  const totalPossiblePoints = questions.reduce((sum, q) => sum + q.points, 0)

  // Calculate iman level as percentage
  const imanLevel = Math.round((barakahPoints / totalPossiblePoints) * 100)

  // Start the game
  const startGame = () => {
    // This function is no longer needed as we start with the splash screen
    // Keeping it for potential future use
    setShowSakaratulMawtSplash(true)
  }

  // Handle splash screen completion
  const handleSplashScreenContinue = () => {
    setShowSakaratulMawtSplash(false)
    setShowComparison(true)
  }

  // Handle comparison view completion
  const handleComparisonContinue = () => {
    setShowComparison(false)
    setShowDeathExperience(true)
  }

  // Handle comparison view back button
  const handleComparisonBack = () => {
    setShowComparison(false)
    setShowSakaratulMawtSplash(true)
  }

  // Handle death experience completion
  const handleDeathExperienceContinue = () => {
    setShowDeathExperience(false)
    setGameState("stage")
  }

  // Handle stage completion
  const handleStageContinue = () => {
    setGameState("question")
  }

  // Handle question answer
  const answerQuestion = (questionId: number, answer: string) => {
    const question = questions.find((q) => q.id === questionId)
    const isCorrect = question?.correctAnswer === answer

    // Update answers record
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }))

    // Update barakah points
    if (isCorrect && question) {
      setBarakahPoints((prev) => prev + question.points)

      // Improve grave conditions for correct answers
      if (barakahPoints > 30) {
        setGraveState("expanded")
        setLightLevel("light")
      } else if (barakahPoints > 15) {
        setLightLevel("dim")
      }
    } else {
      // Worsen grave conditions for incorrect answers
      if (barakahPoints < 10) {
        setGraveState("constricted")
        setLightLevel("dark")
      }
    }

    // Move to next question or next stage
    if (currentQuestionIndex < stageQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else {
      // Move to next stage or end game
      const currentStageIndex = afterlifeStages.findIndex((s) => s.id === currentStage)

      if (currentStageIndex < afterlifeStages.length - 1) {
        // Move to next stage
        setCurrentStage(afterlifeStages[currentStageIndex + 1].id)
        setCurrentQuestionIndex(0)
        setGameState("stage")
      } else {
        // End game
        setGameState("result")
      }
    }
  }

  // Restart the game
  const restartGame = () => {
    setGameState("stage")
    setCurrentStage("death")
    setCurrentQuestionIndex(0)
    setBarakahPoints(0)
    setAnswers({})
    setGraveState("neutral")
    setLightLevel("dim")
    setShowDeathExperience(false)
    setShowComparison(false)
    setShowSakaratulMawtSplash(true)
  }

  // Toggle sound
  const toggleSound = () => {
    setSoundEnabled((prev) => !prev)
  }

  // Change question count
  const handleChangeQuestionCount = (count: number) => {
    setQuestionCount(count)
  }

  // Determine if we should show the Iman-o-meter
  const shouldShowImanOMeter = !showSakaratulMawtSplash && !showComparison

  return (
    <div className="w-full max-w-4xl mx-auto p-4 relative">
      <div className="flex justify-center mb-6">{logoLoaded ? <Logo size="lg" /> : <TextLogo size="lg" />}</div>

      {/* Iman-o-meter */}
      {shouldShowImanOMeter && (
        <ImanOMeter imanLevel={imanLevel} totalPossiblePoints={totalPossiblePoints} currentPoints={barakahPoints} />
      )}

      {/* Audio controller */}
      <AudioController enableSound={soundEnabled} onToggleSound={toggleSound} />

      {/* Educational modal */}
      <EducationalModal />

      {/* Settings modal */}
      <SettingsModal
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        questionCount={questionCount}
        onChangeQuestionCount={handleChangeQuestionCount}
        maxQuestions={questions.length}
      />

      {/* Journey map */}
      {gameState !== "intro" && !showDeathExperience && !showSakaratulMawtSplash && !showComparison && (
        <JourneyMap currentStage={currentStage} />
      )}

      {/* Visual effects layer */}
      <VisualEffects graveState={graveState} lightLevel={lightLevel} />

      {/* Progress tracker - removed Barakah points display */}
      {gameState === "question" && (
        <ProgressTracker
          currentQuestion={currentQuestionIndex + 1}
          totalQuestions={stageQuestions.length}
          answers={answers}
          questions={questions}
          barakahPoints={barakahPoints}
          totalPossiblePoints={totalPossiblePoints}
        />
      )}

      {/* Game screens */}
      {showSakaratulMawtSplash && (
        <SakaratulMawtSplashScreen onContinue={handleSplashScreenContinue} isFirstScreen={true} />
      )}

      {showComparison && (
        <StageComparisonView stage={currentStage} onContinue={handleComparisonContinue} onBack={handleComparisonBack} />
      )}

      {showDeathExperience && (
        <DeathExperienceScene
          barakahPoints={barakahPoints}
          totalPossiblePoints={totalPossiblePoints}
          onContinue={handleDeathExperienceContinue}
        />
      )}

      {gameState === "stage" && stageInfo && !showSakaratulMawtSplash && !showDeathExperience && !showComparison && (
        <StageScreen stage={stageInfo} onContinue={handleStageContinue} />
      )}

      {gameState === "question" && currentQuestion && (
        <QuestionScreen
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={stageQuestions.length}
          onAnswer={answerQuestion}
          barakahPoints={barakahPoints}
        />
      )}

      {gameState === "result" && (
        <>
          <ResultScreen
            barakahPoints={barakahPoints}
            totalPossiblePoints={totalPossiblePoints}
            answers={answers}
            questions={questions}
            onRestart={restartGame}
          />
          <div className="mt-6">
            <DestinationVisualization
              score={Math.round((barakahPoints / totalPossiblePoints) * 100)}
              onClose={restartGame}
            />
          </div>
        </>
      )}
    </div>
  )
}
