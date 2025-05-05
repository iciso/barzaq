"use client"

import { useState } from "react"
import { questions } from "@/lib/questions"
import { afterlifeStages } from "@/lib/stages"
import type { GameState, AfterlifeStage } from "@/lib/types"
import { QuestionScreen } from "@/components/question-screen"
import { ChatQuestionScreen } from "@/components/chat-question-screen"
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

export function BarzaqGame() {
  const [gameState, setGameState] = useState<GameState>("stage")
  const [currentStage, setCurrentStage] = useState<AfterlifeStage>("death")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [graveState, setGraveState] = useState<"neutral" | "expanded" | "constricted">("neutral")
  const [lightLevel, setLightLevel] = useState<"dark" | "dim" | "light">("dim")
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [questionCount, setQuestionCount] = useState(10)
  const [showDeathExperience, setShowDeathExperience] = useState(false)
  const [showSakaratulMawtSplash, setShowSakaratulMawtSplash] = useState(true)
  const [showComparison, setShowComparison] = useState(false)
  const [imanPercentage, setImanPercentage] = useState(50) // Default to 50%
  const [useChatInterface, setUseChatInterface] = useState(true) // Enable chat interface by default

  // Filter questions for the current stage
  const stageQuestions = questions.filter((q) => q.stage === currentStage)

  // Get current question
  const currentQuestion = stageQuestions[currentQuestionIndex]

  // Get current stage info
  const stageInfo = afterlifeStages.find((s) => s.id === currentStage)

  // Calculate total possible points
  const totalPossiblePoints = questions.reduce((sum, q) => sum + q.points, 0)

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

    // Update iman percentage
    if (isCorrect && question) {
      setImanPercentage((prev) => Math.min(100, prev + 5)) // Increase iman by 5% for correct answers

      // Improve grave conditions for higher iman
      if (imanPercentage > 70) {
        setGraveState("expanded")
        setLightLevel("light")
      } else if (imanPercentage > 40) {
        setLightLevel("dim")
      }
    } else {
      setImanPercentage((prev) => Math.max(0, prev - 5)) // Decrease iman by 5% for incorrect answers

      // Worsen grave conditions for lower iman
      if (imanPercentage < 30) {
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
    setImanPercentage(50) // Reset to default 50%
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

  // Toggle chat interface
  const toggleChatInterface = () => {
    setUseChatInterface((prev) => !prev)
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 relative">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-amber-500">BARZAQ</h1>
        <p className="text-slate-300">The Islamic Afterlife Journey</p>
      </div>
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
        useChatInterface={useChatInterface}
        onToggleChatInterface={toggleChatInterface}
      />

      {/* Journey map */}
      {gameState !== "intro" && !showDeathExperience && !showSakaratulMawtSplash && !showComparison && (
        <JourneyMap currentStage={currentStage} />
      )}

      {/* Visual effects layer */}
      <VisualEffects graveState={graveState} lightLevel={lightLevel} />

      {/* Progress tracker */}
      {gameState === "question" && !useChatInterface && (
        <ProgressTracker
          currentQuestion={currentQuestionIndex + 1}
          totalQuestions={stageQuestions.length}
          answers={answers}
          questions={questions}
          imanPercentage={imanPercentage}
          totalPossiblePoints={totalPossiblePoints}
        />
      )}

      {/* Game screens */}
      {showSakaratulMawtSplash && (
        <SakaratulMawtSplashScreen onContinue={handleSplashScreenContinue} isFirstScreen={true} />
      )}

      {showComparison && (
        <StageComparisonView
          stage={currentStage}
          onContinue={handleComparisonContinue}
          onBack={handleComparisonBack}
          imanPercentage={imanPercentage}
        />
      )}

      {showDeathExperience && (
        <DeathExperienceScene imanPercentage={imanPercentage} onContinue={handleDeathExperienceContinue} />
      )}

      {gameState === "stage" && stageInfo && !showSakaratulMawtSplash && !showDeathExperience && !showComparison && (
        <StageScreen stage={stageInfo} onContinue={handleStageContinue} />
      )}

      {gameState === "question" &&
        currentQuestion &&
        (useChatInterface ? (
          <ChatQuestionScreen
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={stageQuestions.length}
            onAnswer={answerQuestion}
            imanPercentage={imanPercentage}
            soundEnabled={soundEnabled}
          />
        ) : (
          <QuestionScreen
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={stageQuestions.length}
            onAnswer={answerQuestion}
            imanPercentage={imanPercentage}
          />
        ))}

      {gameState === "result" && (
        <>
          <ResultScreen
            imanPercentage={imanPercentage}
            answers={answers}
            questions={questions}
            onRestart={restartGame}
          />
          <div className="mt-6">
            <DestinationVisualization score={imanPercentage} onClose={restartGame} />
          </div>
        </>
      )}
    </div>
  )
}
