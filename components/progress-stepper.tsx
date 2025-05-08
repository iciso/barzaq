import { cn } from "@/lib/utils"

interface Step {
  id: string
  label: string
}

interface ProgressStepperProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export function ProgressStepper({ steps, currentStep, className }: ProgressStepperProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isActive = index <= currentStep
          const isCompleted = index < currentStep

          return (
            <div key={step.id} className="flex flex-col items-center">
              {/* Connector line before the step (except for the first step) */}
              {index > 0 && (
                <div
                  className={cn(
                    "h-1 w-full absolute -translate-y-1/2 -translate-x-1/2",
                    isActive ? "bg-indigo-600" : "bg-gray-300",
                  )}
                  style={{ width: `calc(100% / ${steps.length - 1})` }}
                />
              )}

              {/* Step circle */}
              <div
                className={cn(
                  "relative z-10 flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium border-2",
                  isActive ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-500 border-gray-300",
                )}
              >
                {isCompleted ? (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>

              {/* Step label */}
              <span className={cn("mt-2 text-xs font-medium", isActive ? "text-indigo-600" : "text-gray-500")}>
                {step.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
