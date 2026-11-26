import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type StepIndicatorProps = {
  currentStep: number;
  totalSteps?: number;
  steps: { id: number; title: string; description: string }[];
  onStepClick?: (step: number) => void;
};

export function StepIndicator({
  currentStep,
  steps,
  onStepClick,
}: StepIndicatorProps): React.JSX.Element {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, idx) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          const isClickable = Boolean(onStepClick && step.id <= currentStep);

          return (
            <React.Fragment key={step.id}>
              {/* Step Item */}
              <div
                onClick={() => isClickable && onStepClick && onStepClick(step.id)}
                className={cn(
                  "flex items-center gap-3 transition-colors",
                  isClickable ? "cursor-pointer" : "cursor-default"
                )}
                role="button"
                tabIndex={isClickable ? 0 : -1}
                aria-current={isCurrent ? "step" : undefined}
              >
                {/* Number / Check circle */}
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all",
                    isCompleted
                      ? "bg-success text-surface shadow-sm"
                      : isCurrent
                      ? "bg-accent text-accent-foreground ring-4 ring-accent-light shadow-sm"
                      : "bg-surface-tertiary text-text-muted border border-border"
                  )}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : `0${step.id}`}
                </div>

                {/* Text Label */}
                <div className="hidden sm:block text-left">
                  <div
                    className={cn(
                      "text-xs font-bold uppercase tracking-wider",
                      isCurrent
                        ? "text-accent"
                        : isCompleted
                        ? "text-text-primary"
                        : "text-text-muted"
                    )}
                  >
                    Step {step.id}
                  </div>
                  <div className="text-xs font-medium text-text-secondary">
                    {step.title}
                  </div>
                </div>
              </div>

              {/* Connector line between steps */}
              {idx < steps.length - 1 && (
                <div
                  className={cn(
                    "h-0.5 flex-1 mx-2 sm:mx-4 transition-colors",
                    step.id < currentStep ? "bg-success" : "bg-border"
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
