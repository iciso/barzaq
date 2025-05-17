"use client"

import { useState, useEffect } from "react"
import { IntroScreen } from "./intro-screen"
import { ResultScreen } from "./result-screen"
import { afterlifeStages } from "@/lib/stages"
import { questions } from "@/lib/questions"
import { SakaratulMawtScene } from "./sakaratul-mawt-scene"
import { SakaratulMawtSplashScreen } from "./sakaratul-mawt-splash-screen"
import { SoulJourneySplashScreen } from "./soul-journey-splash-screen"
import { QuestioningSplashScreen } from "./questioning-splash-screen"
import { BarzaqLifeSplashScreen } from "./barzaq-life-splash-screen"
import { SignsHourSplashScreen } from "./signs-hour-splash-screen"
import { ResurrectionSplashScreen } from "./resurrection-splash-screen"
import { JudgmentSplashScreen } from "./judgment-splash-screen"
import { StageComparisonView } from "./stage-comparison-view"
import { ImanCheck } from "./iman-check"
import { TransitionLoader } from "./transition-loader"
import type { GameState } from "@/lib/types"
import { DebugPanel } from "./debug-panel"
import { ProgressStepper } from "./progress-stepper"
import { FadeTransition } from "./fade-transition"

export function BarzaqGame() {
  const [gameState, setGameState] = useState<GameState>("intro")
  const [currentStageIndex, setCurrentStageIndex] = useState(0)
  const [currentSubStage, setCurrentSubStage] = useState<
    "splash" | "visualization" | "exploration" | "questions" | "comparison"
  >("splash")
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [imanPercentage, setImanPercentage] = useState(50)
  const [isLoading, setIsLoading] = useState(false)
  const [showComparison, setShowComparison] = useState(false)
  const [showDevTools, setShowDevTools] = useState(false)
  const [nextStageName, setNextStageName] = useState("")

  const currentStage = afterlifeStages[currentStageIndex]

  // Filter questions for the current stage
  const stageQuestions = questions.filter((q) => q.stage === currentStage.id)

  // Add keyboard shortcut to show dev tools
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Press 'D' key or Ctrl+D to toggle dev tools
      if (e.key === "d" || e.key === "D" || (e.ctrlKey && e.key === "d")) {
        e.preventDefault() // Prevent browser default behavior for Ctrl+D
        setShowDevTools((prev) => !prev)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Handle starting the game from intro
  const handleStartGame = () => {
    setGameState("stage")
    setCurrentStageIndex(0)
    setCurrentSubStage("splash")
  }

  // Handle splash screen completion
  const handleSplashComplete = () => {
    setIsLoading(true)

    // Use a slightly longer timeout for a smoother transition
    setTimeout(() => {
      setCurrentSubStage("questions")
      setTimeout(() => {
        setIsLoading(false)
      }, 300) // Short delay before removing the loader to ensure smooth transition
    }, 800)
  }

  // Handle visualization completion
  const handleVisualizationComplete = () => {
    setCurrentSubStage("exploration")
  }

  // Handle exploration completion
  const handleExplorationComplete = () => {
    setCurrentSubStage("questions")
  }

  // Handle answering questions
  const handleAnswerQuestion = (questionId: number, answer: string, isCorrect: boolean) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }))

    if (isCorrect) {
      setScore((prev) => prev + 1)
      setImanPercentage((prev) => Math.min(prev + 5, 100))
    } else {
      setImanPercentage((prev) => Math.max(prev - 3, 0))
    }
  }

  // Handle completing questions
  const handleQuestionsComplete = (finalScore: number) => {
    console.log("Questions completed with score:", finalScore)
    setShowComparison(true)
    setCurrentSubStage("comparison")
  }

  // Handle comparison view completion
  const handleComparisonComplete = () => {
    setIsLoading(true)

    if (currentStageIndex < afterlifeStages.length - 1) {
      // Set the next stage name for the transition loader
      const nextStage = afterlifeStages[currentStageIndex + 1]
      setNextStageName(nextStage.title)

      setTimeout(() => {
        setCurrentStageIndex((prev) => prev + 1)
        setCurrentSubStage("splash")
        setShowComparison(false)
        setIsLoading(false)
      }, 1500)
    } else {
      setTimeout(() => {
        setGameState("result")
        setIsLoading(false)
      }, 1500)
    }
  }

  // Development function to skip to a specific stage
  const skipToStage = (stageIndex: number) => {
    setCurrentStageIndex(stageIndex)
    setCurrentSubStage("splash")
    setShowComparison(false)
    setGameState("stage")
  }

  // Get transition text based on current stage and next stage
  const getTransitionText = () => {
    if (nextStageName) {
      return `Transitioning to ${nextStageName}...`
    }
    return "Transitioning to next stage of the Islamic Afterlife Journey..."
  }

  // Get the current stage title for display
  const getCurrentStageTitle = () => {
    return currentStage.title
  }

  // Render the appropriate splash screen based on the current stage
  const renderSplashScreen = () => {
    switch (currentStage.id) {
      case "death":
        return <SakaratulMawtSplashScreen onComplete={handleSplashComplete} isFirstScreen={currentStageIndex === 0} />
      case "soul_journey":
        return <SoulJourneySplashScreen onComplete={handleSplashComplete} />
      case "questioning":
        return <QuestioningSplashScreen onComplete={handleSplashComplete} />
      case "barzakh":
        return <BarzaqLifeSplashScreen onComplete={handleSplashComplete} />
      case "signs":
        return <SignsHourSplashScreen onComplete={handleSplashComplete} />
      case "resurrection":
        return <ResurrectionSplashScreen onComplete={handleSplashComplete} />
      case "judgment":
        return <JudgmentSplashScreen onComplete={handleSplashComplete} />
      default:
        return (
          <div className="p-8 bg-slate-800 text-white rounded-lg shadow-lg max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">{currentStage.title}</h2>
            <p className="mb-4">{currentStage.longDescription}</p>
            <button
              onClick={handleSplashComplete}
              className="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700"
            >
              Continue
            </button>
          </div>
        )
    }
  }

  // Render the appropriate visualization based on the current stage
  const renderVisualization = () => {
    switch (currentStage.id) {
      case "death":
        return <SakaratulMawtScene onComplete={handleVisualizationComplete} />
      // Add more visualizations for other stages as they are developed
      default:
        return (
          <div className="p-8 bg-slate-800 text-white rounded-lg shadow-lg max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">{currentStage.title}</h2>
            <p className="mb-4">Visualization for this stage is under development.</p>
            <button
              onClick={handleVisualizationComplete}
              className="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700"
            >
              Continue to Exploration
            </button>
          </div>
        )
    }
  }

  // Render the appropriate exploration content based on the current stage
  const renderExploration = () => {
    return (
      <div className="p-8 bg-slate-800 text-white rounded-lg shadow-lg max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Explore {currentStage.title}</h2>
        <p className="mb-4">
          Take time to explore and understand the concepts of this stage before proceeding to the knowledge check.
        </p>
        <button
          onClick={handleExplorationComplete}
          className="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700"
        >
          Continue to Iman Check
        </button>
      </div>
    )
  }

  // Render the game content based on the current state
  const renderGameContent = () => {
    if (isLoading) {
      return (
        <FadeTransition show={true} className="min-h-[500px]">
          <TransitionLoader
            className="min-h-[500px]"
            nextStage={nextStageName || "next stage"}
            text={getTransitionText()}
            currentStageTitle={getCurrentStageTitle()}
          />
        </FadeTransition>
      )
    }

    switch (gameState) {
      case "intro":
        return (
          <FadeTransition show={true}>
            <IntroScreen onStart={handleStartGame} />
          </FadeTransition>
        )

      case "stage":
        if (showComparison) {
          return (
            <FadeTransition show={true}>
              <StageComparisonView
                stage={currentStage.id}
                imanPercentage={imanPercentage}
                onContinue={handleComparisonComplete}
                onBack={() => {
                  setShowComparison(false)
                  setCurrentSubStage("questions")
                }}
              />
            </FadeTransition>
          )
        }

        console.log("Current sub-stage:", currentSubStage)
        switch (currentSubStage) {
          case "splash":
            return <FadeTransition show={true}>{renderSplashScreen()}</FadeTransition>
          case "visualization":
            return <FadeTransition show={true}>{renderVisualization()}</FadeTransition>
          case "exploration":
            return <FadeTransition show={true}>{renderExploration()}</FadeTransition>
          case "questions":
            return (
              <FadeTransition show={true}>
                <ImanCheck
                  questions={stageQuestions}
                  onAnswer={handleAnswerQuestion}
                  onComplete={handleQuestionsComplete}
                  imanPercentage={imanPercentage}
                  stage={currentStage.title}
                  soundEnabled={true}
                />
              </FadeTransition>
            )
          default:
            return null
        }

      case "result":
        return (
          <FadeTransition show={true}>
            <ResultScreen
              score={score}
              totalQuestions={questions.length}
              imanPercentage={imanPercentage}
              onRestart={() => {
                setGameState("intro")
                setCurrentStageIndex(0)
                setScore(0)
                setAnswers({})
                setImanPercentage(50)
              }}
            />
          </FadeTransition>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <div className="flex-1 container mx-auto py-8 px-4 relative min-h-[600px]">
        {renderGameContent()}

        {/* Developer Tools Panel - Press 'D' key or Ctrl+D to show/hide */}
        {showDevTools && (
          <div className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white p-4 z-50">
            <div className="container mx-auto">
              <h3 className="text-lg font-bold mb-2">Developer Tools (Press D or Ctrl+D to hide)</h3>

              {/* Progress through stages */}
              <div className="mb-4 bg-gray-700 p-3 rounded">
                <h4 className="text-sm font-semibold mb-2">Progress Through Afterlife Journey</h4>
                <ProgressStepper
                  steps={afterlifeStages.map((stage, index) => ({
                    id: stage.id,
                    label: stage.title,
                  }))}
                  currentStep={currentStageIndex}
                  className="mb-3"
                />
                <div className="text-xs text-gray-300 mt-1">
                  Current Stage: {currentStageIndex + 1} of {afterlifeStages.length} - {currentStage.title}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {afterlifeStages.map((stage, index) => (
                  <button
                    key={stage.id}
                    onClick={() => skipToStage(index)}
                    className={`px-3 py-1 rounded text-sm ${
                      currentStageIndex === index ? "bg-amber-600" : "bg-gray-600"
                    }`}
                  >
                    Skip to {stage.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <DebugPanel
        gameState={gameState}
        currentStageIndex={currentStageIndex}
        currentSubStage={currentSubStage}
        imanPercentage={imanPercentage}
      />
    </div>
  )
}
