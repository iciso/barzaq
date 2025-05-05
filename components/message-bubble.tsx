import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { TypingAnimation } from "./typing-animation"
import { User, UserRound, AlertCircle } from "lucide-react"

type MessageType = "angel" | "human" | "system"

interface MessageBubbleProps {
  type: MessageType
  content: string
  isTyping?: boolean
  onTypingComplete?: () => void
  typingSpeed?: number
  showAvatar?: boolean
}

export function MessageBubble({
  type,
  content,
  isTyping = false,
  onTypingComplete,
  typingSpeed = 30,
  showAvatar = true,
}: MessageBubbleProps) {
  // Define avatar and colors based on message type
  const avatarMap: Record<MessageType, ReactNode> = {
    angel: (
      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
        <User size={18} />
      </div>
    ),
    human: (
      <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white">
        <UserRound size={18} />
      </div>
    ),
    system: (
      <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-white">
        <AlertCircle size={18} />
      </div>
    ),
  }

  const bubbleClasses: Record<MessageType, string> = {
    angel: "bg-blue-600/30 border-blue-700 text-blue-50",
    human: "bg-amber-800/40 border-amber-900 text-amber-50",
    system: "bg-slate-800/80 border-slate-700 text-slate-200",
  }

  const containerClasses: Record<MessageType, string> = {
    angel: "ml-auto justify-end",
    human: "mr-auto justify-start",
    system: "mx-auto justify-center",
  }

  const bubbleShapeClasses: Record<MessageType, string> = {
    angel: "rounded-tl-lg rounded-bl-lg rounded-br-lg",
    human: "rounded-tr-lg rounded-br-lg rounded-bl-lg",
    system: "rounded-lg",
  }

  return (
    <div className={cn("flex w-full max-w-[85%] items-end gap-2", containerClasses[type])}>
      {showAvatar && type === "human" && <div className="mb-1">{avatarMap[type]}</div>}

      <div
        className={cn(
          "p-3 border shadow-md",
          bubbleClasses[type],
          bubbleShapeClasses[type],
          type === "system" && "text-center text-sm",
        )}
      >
        {isTyping ? (
          <TypingAnimation text={content} onComplete={onTypingComplete} speed={typingSpeed} />
        ) : (
          <p className="whitespace-pre-wrap">{content}</p>
        )}
      </div>

      {showAvatar && type === "angel" && <div className="mb-1">{avatarMap[type]}</div>}
    </div>
  )
}
