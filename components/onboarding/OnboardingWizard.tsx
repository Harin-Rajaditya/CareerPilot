"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Compass,
  User,
  Target,
  Layers,
  Save,
  RotateCcw,
} from "lucide-react";
import { FormField } from "@/components/ui/FormField";
import { SelectField } from "@/components/ui/SelectField";
import { StepIndicator } from "@/components/onboarding/StepIndicator";
import { PreparationRating } from "@/components/onboarding/PreparationRating";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  CareerPilotProfile,
  PreparationLevel,
  PreparationSelfAssessment,
  TargetCompanyType,
} from "@/types";
import { getStoredProfile, saveProfile } from "@/lib/storage";

const CAREER_PATHS = [
  "Software Development",
  "Data Science",
  "AI / Machine Learning",
  "Cloud / DevOps",
  "Cyber Security",
  "Other",
];

const ROLES_BY_PATH: Record<string, string[]> = {
  "Software Development": [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Software Engineer",
  ],
  "Data Science": [
    "Data Analyst",
    "Data Scientist",
    "ML Engineer",
  ],
  "AI / Machine Learning": [
    "AI Engineer",
    "ML Engineer",
    "Generative AI Engineer",
  ],
  "Cloud / DevOps": [
    "Cloud Engineer",
    "DevOps Engineer",
    "Site Reliability Engineer",
  ],
  "Cyber Security": [
    "Security Analyst",
    "Cyber Security Engineer",
    "SOC Analyst",
  ],
  "Other": [
    "Technical Consultant",
    "Product Analyst",
    "QA / Test Automation Engineer",
  ],
};

const TIMELINES = [
  "July 2026",
  "October 2026",
  "December 2026",
  "April 2027",
  "June 2027",
  "December 2027",
];

const COMPANY_TYPES: TargetCompanyType[] = [
  "Product Company",
  "Service Company",
  "Startup",
  "Any",
];

const DEGREES = [
  "B.Tech / B.E.",
  "B.Sc Computer Science / IT",
  "BCA",
  "M.Tech / M.E.",
  "MCA",
  "Other",
];

const BRANCHES = [
  "Computer Science & Engineering",
  "Information Technology",
  "Artificial Intelligence & Data Science",
  "Electronics & Communication Engineering",
  "Electrical & Electronics Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Other",
];

const DEFAULT_PREPARATION: PreparationSelfAssessment = {
  programming: "Developing",
  dsa: "Beginner",
  coreCS: "Developing",
  development: "Developing",
  projects: "Beginner",
  aptitude: "Developing",
  communication: "Intermediate",
  resume: "Beginner",
  interview: "Beginner",
};

export function OnboardingWizard(): React.JSX.Element {
  const router = useRouter();

  // Wizard state
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isEditingExisting, setIsEditingExisting] = useState<boolean>(false);
  const [isSavedSuccessfully, setIsSavedSuccessfully] = useState<boolean>(false);

  // Form Fields: Step 1 Personal
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [degree, setDegree] = useState(DEGREES[0]);
  const [branch, setBranch] = useState(BRANCHES[0]);
  const [graduationYear, setGraduationYear] = useState("2027");

  // Form Fields: Step 2 Career Goal
  const [careerPath, setCareerPath] = useState(CAREER_PATHS[0]);
  const [targetRole, setTargetRole] = useState(ROLES_BY_PATH[CAREER_PATHS[0]][0]);
  const [placementTimeline, setPlacementTimeline] = useState(TIMELINES[1]);
  const [companyType, setCompanyType] = useState<TargetCompanyType>("Product Company");

  // Form Fields: Step 3 Preparation
  const [preparation, setPreparation] = useState<PreparationSelfAssessment>(DEFAULT_PREPARATION);

  // Validation Errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Load existing profile from LocalStorage on mount
  useEffect(() => {
    const existing = getStoredProfile();
    if (existing && existing.personal && existing.personal.fullName) {
      setIsEditingExisting(true);
      setFullName(existing.personal.fullName);
      setEmail(existing.personal.email || "");
      setCollege(existing.personal.college || "");
      setDegree(existing.personal.degree || DEGREES[0]);
      setBranch(existing.personal.branch || BRANCHES[0]);
      setGraduationYear(String(existing.personal.graduationYear || 2027));

      if (existing.careerGoal) {
        const path = existing.careerGoal.careerPath || CAREER_PATHS[0];
        setCareerPath(path);
        setTargetRole(existing.careerGoal.targetRole || ROLES_BY_PATH[path]?.[0] || "");
        setPlacementTimeline(existing.careerGoal.placementTimeline || TIMELINES[1]);
        if (existing.careerGoal.companyType) {
          setCompanyType(existing.careerGoal.companyType);
        }
      }

      if (existing.preparation) {
        setPreparation(existing.preparation);
      }
    }
  }, []);

  // Update target role when career path changes
  const handleCareerPathChange = (newPath: string) => {
    setCareerPath(newPath);
    const availableRoles = ROLES_BY_PATH[newPath] || [];
    setTargetRole(availableRoles[0] || "");
    if (errors.careerPath) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.careerPath;
        return next;
      });
    }
  };

  const handlePreparationChange = (
    key: keyof PreparationSelfAssessment,
    level: PreparationLevel
  ) => {
    setPreparation((prev) => ({
      ...prev,
      [key]: level,
    }));
  };

  // Step 1 Validation
  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }
    if (!college.trim()) {
      newErrors.college = "Please enter your college or university name.";
    }
    if (!degree) {
      newErrors.degree = "Please select your degree program.";
    }
    if (!branch.trim()) {
      newErrors.branch = "Please select or specify your department / branch.";
    }
    const gradYearNum = parseInt(graduationYear, 10);
    if (isNaN(gradYearNum) || gradYearNum < 2020 || gradYearNum > 2035) {
      newErrors.graduationYear = "Please enter a valid graduation year (e.g., 2026 or 2027).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Step 2 Validation
  const validateStep2 = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!careerPath) {
      newErrors.careerPath = "Please select a target career path.";
    }
    if (!targetRole) {
      newErrors.targetRole = "Please select a target role.";
    }
    if (!placementTimeline) {
      newErrors.placementTimeline = "Please select your target placement timeline.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextFromStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNextFromStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Save Final Profile
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep1()) {
      setCurrentStep(1);
      return;
    }
    if (!validateStep2()) {
      setCurrentStep(2);
      return;
    }

    const now = new Date().toISOString();
    const existing = getStoredProfile();

    const profileData: CareerPilotProfile = {
      version: 1,
      personal: {
        fullName: fullName.trim(),
        email: email.trim(),
        college: college.trim(),
        degree,
        branch,
        graduationYear: parseInt(graduationYear, 10),
      },
      careerGoal: {
        careerPath,
        targetRole,
        placementTimeline,
        companyType,
      },
      preparation,
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };

    saveProfile(profileData);
    setIsSavedSuccessfully(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stepsList = [
    { id: 1, title: "Personal Info", description: "Academic & personal details" },
    { id: 2, title: "Career Goal", description: "Target role & timeline" },
    { id: 3, title: "Preparation", description: "Skill self-assessment" },
  ];

  // Success view after save
  if (isSavedSuccessfully) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <Card className="text-center p-8 sm:p-10 border-success-light bg-surface shadow-md">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-lightest text-success mb-5">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <Badge variant="success" className="mb-3">
            Profile Saved Locally
          </Badge>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-darkest">
            {isEditingExisting ? "Your Profile Has Been Updated!" : "Your Career Roadmap is Ready!"}
          </h2>

          <p className="mt-3 text-sm text-text-secondary leading-relaxed max-w-lg mx-auto">
            Your profile has been saved securely to your browser storage. Your personalized roadmap is calibrated for{" "}
            <strong>{targetRole}</strong> targeting <strong>{placementTimeline}</strong>.
          </p>

          {/* Quick Summary Card */}
          <div className="mt-6 rounded-xl bg-surface-secondary border border-border p-4 text-left space-y-2 text-xs">
            <div className="flex justify-between border-b border-border pb-2">
              <span className="text-text-muted">Student:</span>
              <span className="font-semibold text-text-primary">{fullName}</span>
            </div>
            <div className="flex justify-between border-b border-border pb-2">
              <span className="text-text-muted">Institution:</span>
              <span className="font-medium text-text-primary">{college} ({degree})</span>
            </div>
            <div className="flex justify-between border-b border-border pb-2">
              <span className="text-text-muted">Target Career:</span>
              <span className="font-semibold text-accent">{targetRole} ({careerPath})</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-text-muted">Timeline:</span>
              <span className="font-medium text-text-primary">{placementTimeline} • {companyType}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm hover:bg-accent-dark transition-colors"
            >
              <span>Continue to Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsSavedSuccessfully(false);
                setCurrentStep(1);
              }}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-border bg-surface px-5 py-3 text-sm font-semibold text-text-primary hover:bg-surface-secondary transition-colors"
            >
              <RotateCcw className="h-4 w-4 text-text-secondary" />
              <span>Edit Details</span>
            </button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Welcome Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent-muted px-3.5 py-1 text-xs font-semibold text-accent mb-3">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Personal Placement Configuration</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-text-darkest sm:text-4xl">
          Build Your Placement Roadmap
        </h1>

        <p className="mt-2 text-sm sm:text-base text-text-secondary max-w-xl mx-auto leading-relaxed">
          CareerPilot tailors your preparation roadmap, skill targets, and readiness milestones to your exact target role and current preparation level.
        </p>

        {isEditingExisting && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-surface border border-accent/30 px-3.5 py-1.5 text-xs text-text-primary">
            <Badge variant="accent">Loaded</Badge>
            <span>You have an existing profile saved. Any changes will update your local roadmap state.</span>
          </div>
        )}
      </div>

      {/* Step Indicator */}
      <div className="mb-8 rounded-2xl border border-border bg-surface p-4 sm:p-6 shadow-sm">
        <StepIndicator
          currentStep={currentStep}
          steps={stepsList}
          onStepClick={(step) => {
            if (step === 1) setCurrentStep(1);
            if (step === 2 && validateStep1()) setCurrentStep(2);
            if (step === 3 && validateStep1() && validateStep2()) setCurrentStep(3);
          }}
        />
      </div>

      {/* Main Multi-Step Form */}
      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
        {/* STEP 1: PERSONAL INFORMATION */}
        {currentStep === 1 && (
          <form onSubmit={handleNextFromStep1} className="space-y-6">
            <div className="border-b border-border pb-4">
              <h2 className="text-lg font-bold text-text-darkest flex items-center gap-2">
                <User className="h-5 w-5 text-accent" />
                Personal & Academic Details
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Provide your basic academic background to calibrate your preparation timeline.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <FormField
                  label="Full Name"
                  required
                  placeholder="e.g., Priya Sundaram"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.fullName;
                        return next;
                      });
                    }
                  }}
                  error={errors.fullName}
                  helperText="Used across your personal preparation workspace and exports."
                />
              </div>

              <div className="sm:col-span-2">
                <FormField
                  label="Email Address"
                  type="email"
                  placeholder="e.g., student@college.edu (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  helperText="Optional. Never shared with third parties or cloud servers."
                />
              </div>

              <div className="sm:col-span-2">
                <FormField
                  label="College / Institution"
                  required
                  placeholder="e.g., National Institute of Technology"
                  value={college}
                  onChange={(e) => {
                    setCollege(e.target.value);
                    if (errors.college) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.college;
                        return next;
                      });
                    }
                  }}
                  error={errors.college}
                />
              </div>

              <div>
                <SelectField
                  label="Degree Program"
                  required
                  options={DEGREES}
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  error={errors.degree}
                />
              </div>

              <div>
                <SelectField
                  label="Branch / Department"
                  required
                  options={BRANCHES}
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  error={errors.branch}
                />
              </div>

              <div>
                <FormField
                  label="Graduation Year"
                  required
                  type="number"
                  min="2022"
                  max="2035"
                  value={graduationYear}
                  onChange={(e) => {
                    setGraduationYear(e.target.value);
                    if (errors.graduationYear) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.graduationYear;
                        return next;
                      });
                    }
                  }}
                  error={errors.graduationYear}
                  helperText="Expected year of graduation."
                />
              </div>
            </div>

            <div className="pt-4 border-t border-border flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm hover:bg-accent-dark transition-colors"
              >
                <span>Continue to Career Goal</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: CAREER GOAL & PLACEMENT TARGET */}
        {currentStep === 2 && (
          <form onSubmit={handleNextFromStep2} className="space-y-6">
            <div className="border-b border-border pb-4">
              <h2 className="text-lg font-bold text-text-darkest flex items-center gap-2">
                <Target className="h-5 w-5 text-accent" />
                Target Career Path & Timeline
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Select your intended placement track. CareerPilot configures the roadmap milestones for your choice.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <SelectField
                  label="Target Career Path"
                  required
                  options={CAREER_PATHS}
                  value={careerPath}
                  onChange={(e) => handleCareerPathChange(e.target.value)}
                  error={errors.careerPath}
                  helperText="The broader engineering domain you want to enter."
                />
              </div>

              <div>
                <SelectField
                  label="Target Job Role"
                  required
                  options={ROLES_BY_PATH[careerPath] || []}
                  value={targetRole}
                  onChange={(e) => {
                    setTargetRole(e.target.value);
                    if (errors.targetRole) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.targetRole;
                        return next;
                      });
                    }
                  }}
                  error={errors.targetRole}
                  helperText="Your specific placement role target."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <SelectField
                    label="Target Placement Timeline"
                    required
                    options={TIMELINES}
                    value={placementTimeline}
                    onChange={(e) => setPlacementTimeline(e.target.value)}
                    error={errors.placementTimeline}
                    helperText="When you expect campus drives or hiring tests."
                  />
                </div>

                <div>
                  <SelectField
                    label="Target Company Category"
                    options={COMPANY_TYPES}
                    value={companyType}
                    onChange={(e) => setCompanyType(e.target.value as TargetCompanyType)}
                    helperText="Helps tailor interview preparation focus."
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-text-secondary hover:bg-surface-secondary transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm hover:bg-accent-dark transition-colors"
              >
                <span>Continue to Preparation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: CURRENT PREPARATION SELF-ASSESSMENT */}
        {currentStep === 3 && (
          <form onSubmit={handleSaveProfile} className="space-y-6">
            <div className="border-b border-border pb-4">
              <h2 className="text-lg font-bold text-text-darkest flex items-center gap-2">
                <Layers className="h-5 w-5 text-accent" />
                Current Preparation Assessment
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Rate your honest current standing across the 9 placement categories. This establishes your initial baseline for skill gaps.
              </p>
            </div>

            {/* Preparation Category Ratings */}
            <PreparationRating
              values={preparation}
              onChange={handlePreparationChange}
            />

            {/* Summary preview block */}
            <div className="rounded-xl border border-accent/30 bg-accent-muted/40 p-4 text-xs">
              <div className="font-semibold text-text-darkest mb-1">
                Ready to save your profile:
              </div>
              <p className="text-text-secondary leading-relaxed">
                You are setting up a roadmap for <strong>{targetRole}</strong> ({careerPath}), targeting <strong>{placementTimeline}</strong>.
                Data is saved directly in your browser with zero remote storage.
              </p>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-text-secondary hover:bg-surface-secondary transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground shadow-sm hover:bg-accent-dark transition-colors"
              >
                <Save className="h-4 w-4" />
                <span>{isEditingExisting ? "Save Updated Profile" : "Create My Career Roadmap"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
