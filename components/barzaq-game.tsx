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
import { StageComparisonView } from "./stage-comparison-view"
import { ImanCheck } from "./iman-check"
import { TransitionLoader } from "./transition-loader"
import type { GameState } from "@/lib/types"
import { DebugPanel } from "./debug-panel"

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

  const currentStage = afterlifeStages[currentStageIndex]

  // Filter questions for the current stage
  const stageQuestions = questions.filter((q) => q.stage === currentStage.id)

  // Add keyboard shortcut to show dev tools
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Press 'D' key to toggle dev tools
      if (e.key === "d" || e.key === "D") {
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

    // Skip directly to questions instead of visualization
    setTimeout(() => {
      setCurrentSubStage("questions")
      setIsLoading(false)
    }, 500)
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

    setTimeout(() => {
      if (currentStageIndex < afterlifeStages.length - 1) {
        setCurrentStageIndex((prev) => prev + 1)
        setCurrentSubStage("splash")
        setShowComparison(false)
      } else {
        setGameState("result")
      }
      setIsLoading(false)
    }, 1000)
  }

  // Development function to skip to a specific stage
  const skipToStage = (stageIndex: number) => {
    setCurrentStageIndex(stageIndex)
    setCurrentSubStage("splash")
    setShowComparison(false)
    setGameState("stage")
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
      case "barzaq_life":
        return <BarzaqLifeSplashScreen onComplete={handleSplashComplete} />
      default:
        return (
          <div className="p-8 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">{currentStage.title} Splash Screen</h2>
            <p className="mb-4">{currentStage.longDescription}</p>
            <button
              onClick={handleSplashComplete}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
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
          <div className="p-8 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">{currentStage.title} Visualization</h2>
            <p className="mb-4">Visualization for this stage is under development.</p>
            <button
              onClick={handleVisualizationComplete}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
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
      <div className="p-8 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Explore {currentStage.title}</h2>
        <p className="mb-4">
          Take time to explore and understand the concepts of this stage before proceeding to the knowledge check.
        </p>
        <button
          onClick={handleExplorationComplete}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Continue to Iman Check
        </button>
      </div>
    )
  }

  // Render the game content based on the current state
  const renderGameContent = () => {
    if (isLoading) {
      return <TransitionLoader className="min-h-[500px] bg-slate-800 rounded-lg" />
    }

    switch (gameState) {
      case "intro":
        return <IntroScreen onStart={handleStartGame} />

      case "stage":
        if (showComparison) {
          return (
            <StageComparisonView
              stage={currentStage.id}
              imanPercentage={imanPercentage}
              onContinue={handleComparisonComplete}
            />
          )
        }

        console.log("Current sub-stage:", currentSubStage)
        switch (currentSubStage) {
          case "splash":
            return renderSplashScreen()
          case "visualization":
            return renderVisualization()
          case "exploration":
            return renderExploration()
          case "questions":
            return (
              <ImanCheck
                questions={stageQuestions}
                onAnswer={handleAnswerQuestion}
                onComplete={handleQuestionsComplete}
                imanPercentage={imanPercentage}
                stage={currentStage.title}
                soundEnabled={true}
              />
            )
          default:
            return null
        }

      case "result":
        return (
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
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 container mx-auto py-8 px-4">
        {renderGameContent()}

        {/* Developer Tools Panel - Press 'D' key to show/hide */}
        {showDevTools && (
          <div className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white p-4 z-50">
            <div className="container mx-auto">
              <h3 className="text-lg font-bold mb-2">Developer Tools</h3>
              <div className="flex flex-wrap gap-2">
                {afterlifeStages.map((stage, index) => (
                  <button
                    key={stage.id}
                    onClick={() => skipToStage(index)}
                    className={`px-3 py-1 rounded text-sm ${
                      currentStageIndex === index ? "bg-blue-600" : "bg-gray-600"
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
