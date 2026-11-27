import React from "react";
import type { Metadata } from "next";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";

export const metadata: Metadata = {
  title: "Setup Career Goal & Profile — CareerPilot",
  description: "Personalize your placement roadmap, choose your target role, and configure your preparation baseline.",
};

export default function OnboardingPage(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background pb-16">
      <OnboardingWizard />
    </div>
  );
}
