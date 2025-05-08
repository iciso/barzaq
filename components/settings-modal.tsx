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
import { Settings, Volume2, VolumeX } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

interface SettingsModalProps {
  soundEnabled: boolean
  onToggleSound: () => void
  questionCount: number
  onChangeQuestionCount: (count: number) => void
  maxQuestions: number
  useChatInterface?: boolean
  onToggleChatInterface?: () => void
  showSplashScreens?: boolean
  onToggleSplashScreens?: () => void
}

export function SettingsModal({
  soundEnabled,
  onToggleSound,
  questionCount,
  onChangeQuestionCount,
  maxQuestions,
  useChatInterface = true,
  onToggleChatInterface,
  showSplashScreens = true,
  onToggleSplashScreens,
}: SettingsModalProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="absolute top-16 left-4 z-10 bg-slate-800/50 hover:bg-slate-700/50 border-amber-600/50"
          aria-label="Game settings"
        >
          <Settings className="h-5 w-5 text-amber-500" />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-slate-800 text-white border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-xl text-amber-500">Game Settings</DialogTitle>
          <DialogDescription className="text-slate-300">Customize your Barzaq game experience</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Sound</Label>
              <p className="text-sm text-slate-400">Enable ambient sounds and effects</p>
            </div>
            <div className="flex items-center gap-2">
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <Switch
                checked={soundEnabled}
                onCheckedChange={onToggleSound}
                className="data-[state=checked]:bg-amber-600"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <Label className="text-base">Number of Questions</Label>
              <p className="text-sm text-slate-400">
                Choose how many questions to answer per stage (max {maxQuestions})
              </p>
            </div>
            <div className="space-y-2">
              <Slider
                value={[questionCount]}
                min={2}
                max={Math.min(5, maxQuestions)}
                step={1}
                onValueChange={(value) => onChangeQuestionCount(value[0])}
                className="[&_[role=slider]]:bg-amber-600"
              />
              <div className="flex justify-between text-sm text-slate-400">
                <span>2</span>
                <span>{questionCount}</span>
                <span>{Math.min(5, maxQuestions)}</span>
              </div>
            </div>
          </div>

          {/* Chat Interface Toggle */}
          {onToggleChatInterface && (
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Chat Interface</Label>
                <p className="text-sm text-slate-400">Use chat-style question interface</p>
              </div>
              <Switch
                checked={useChatInterface}
                onCheckedChange={onToggleChatInterface}
                className="data-[state=checked]:bg-amber-600"
              />
            </div>
          )}

          {/* Splash Screens Toggle */}
          {onToggleSplashScreens && (
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Splash Screens</Label>
                <p className="text-sm text-slate-400">Show educational splash screens between stages</p>
              </div>
              <Switch
                checked={showSplashScreens}
                onCheckedChange={onToggleSplashScreens}
                className="data-[state=checked]:bg-amber-600"
              />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
