"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import type { Question } from "@/lib/types"
import { afterlifeStages } from "@/lib/stages"
import * as LucideIcons from "lucide-react"
import { ImanOMeter } from "@/components/iman-o-meter"
import { cn } from "@/lib/utils"
import { MessageBubble } from "./message-bubble"
import { useSound } from "./use-sound"
import { AnimatePresence, motion } from "framer-motion"

interface ChatQuestionScreenProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  onAnswer: (questionId: number, answer: string) => void
  imanPercentage: number
  soundEnabled?: boolean
}

type Message = {
  id: string
  type: "angel" | "human" | "system"
  content: string
  isTyping?: boolean
}

export function ChatQuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  imanPercentage,
  soundEnabled = false,
}: ChatQuestionScreenProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [showExplanation, setShowExplanation] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const playMessageSound = useSound("/sounds/message.mp3", { enabled: soundEnabled })
  const playCorrectSound = useSound("/sounds/correct.mp3", { enabled: soundEnabled })
  const playIncorrectSound = useSound("/sounds/incorrect.mp3", { enabled: soundEnabled })

  // Get current stage info
  const stageInfo = afterlifeStages.find((s) => s.id === question.stage)

  // Dynamic icon component renderer
  const renderIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons]
    return IconComponent ? <IconComponent className="h-4 w-4" /> : null
  }

  // Initialize with the question when component mounts or question changes
  useEffect(() => {
    const initialMessage: Message = {
      id: `angel-${Date.now()}`,
      type: "angel",
      content: question.text,
      isTyping: true,
    }

    setMessages([initialMessage])
    setSelectedAnswer("")
    setShowExplanation(false)
    setIsCorrect(null)

    // Play message sound
    playMessageSound()
  }, [question, playMessageSound])

  // Scroll to bottom when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Handle typing completion for angel message
  const handleAngelTypingComplete = () => {
    setMessages((prev) => prev.map((msg) => (msg.type === "angel" && msg.isTyping ? { ...msg, isTyping: false } : msg)))
  }

  const handleSubmit = () => {
    if (!selectedAnswer || isProcessing) return
    setIsProcessing(true)

    const correct = selectedAnswer === question.correctAnswer
    setIsCorrect(correct)

    // Find the selected option label
    const selectedOption = question.options.find((opt) => opt.value === selectedAnswer)

    // Add the human response
    const humanMessage: Message = {
      id: `human-${Date.now()}`,
      type: "human",
      content: selectedOption?.label || selectedAnswer,
    }

    setMessages((prev) => [...prev, humanMessage])
    playMessageSound()

    // Add the explanation after a short delay
    setTimeout(() => {
      if (correct) {
        playCorrectSound()
      } else {
        playIncorrectSound()
      }

      const systemMessage: Message = {
        id: `system-${Date.now()}`,
        type: "system",
        content: `${correct ? "✓ Correct" : "✗ Incorrect"}: ${question.explanation}${
          question.reference ? `\n\n${question.reference}` : ""
        }`,
      }

      setMessages((prev) => [...prev, systemMessage])
      setShowExplanation(true)
      setIsProcessing(false)
    }, 1000)
  }

  const handleContinue = () => {
    onAnswer(question.id, selectedAnswer)
  }

  return (
    <div className="w-full h-full flex flex-col bg-slate-900 text-white">
      {/* Header with progress and stage info */}
      <div className="p-4 border-b border-slate-700 bg-slate-800">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <div className="bg-amber-500/20 p-1 rounded-full text-amber-500">
              {stageInfo && renderIcon(stageInfo.icon)}
            </div>
            <span>{stageInfo?.title}</span>
          </div>
          <div className="w-32">
            <ImanOMeter percentage={imanPercentage} size="sm" showLabel={false} />
          </div>
        </div>
        <div className="flex justify-between items-center text-sm text-slate-400 mb-2">
          <div>
            Question {questionNumber} of {totalQuestions}
          </div>
        </div>
        <Progress value={(questionNumber / totalQuestions) * 100} className="h-2 bg-slate-700" />
      </div>

      {/* Chat area with Islamic-inspired background pattern */}
      <div
        className="flex-1 overflow-y-auto p-4"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23232f3e' fillOpacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundColor: "#0f172a",
          height: "400px", // Fixed height
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800"
          >
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <MessageBubble
                  key={message.id}
                  type={message.type}
                  content={message.content}
                  isTyping={message.isTyping}
                  onTypingComplete={message.type === "angel" ? handleAngelTypingComplete : undefined}
                  typingSpeed={40}
                  showAvatar={true}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        <div ref={chatEndRef} />
      </div>

      {/* Answer options or continue button */}
      <div className="p-4 border-t border-slate-700 bg-slate-800">
        <AnimatePresence mode="wait">
          {!showExplanation ? (
            <motion.div
              key="options"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-2"
            >
              {question.options.map((option) => (
                <motion.button
                  key={option.value}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.1 * question.options.findIndex((o) => o.value === option.value),
                  }}
                  onClick={() => setSelectedAnswer(option.value)}
                  disabled={isProcessing}
                  className={cn(
                    "w-full text-left p-3 rounded-md transition-all duration-200 flex items-center",
                    selectedAnswer === option.value
                      ? "bg-amber-600 text-white"
                      : "bg-slate-700 hover:bg-slate-600 text-white",
                    isProcessing && "opacity-50 cursor-not-allowed",
                  )}
                >
                  <div className="w-6 h-6 mr-3 rounded-full border border-current flex items-center justify-center flex-shrink-0">
                    {selectedAnswer === option.value && <div className="w-3 h-3 rounded-full bg-white" />}
                  </div>
                  <span>{option.label}</span>
                </motion.button>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.3 }}>
                <Button
                  onClick={handleSubmit}
                  disabled={!selectedAnswer || isProcessing}
                  className="w-full mt-4 bg-amber-600 hover:bg-amber-700 text-white disabled:bg-slate-700 transition-all duration-200"
                >
                  {isProcessing ? "Processing..." : "Submit Answer"}
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="continue"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <Button
                onClick={handleContinue}
                className="w-full bg-slate-600 hover:bg-slate-700 text-white transition-all duration-200"
              >
                Continue to Next Question
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
