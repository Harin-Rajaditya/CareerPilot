"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Target,
  Calendar,
  ArrowRight,
  RotateCcw,
  Clock,
  Building2,
  Edit2,
  X,
  Check,
  Sparkles,
  UserPlus,
  AlertTriangle,
} from "lucide-react";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  CareerPilotProfile,
  TargetCompanyType,
  PreparationLevel,
  PreparationSelfAssessment,
} from "@/types";
import { getStoredProfile, saveProfile, resetToFreshProfile } from "@/lib/storage";
import { generatePlacementTimelines } from "@/lib/timeline";

export default function ProfilePage(): React.JSX.Element {
  const router = useRouter();
  const [profile, setProfile] = useState<CareerPilotProfile | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Edit Modals State
  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [isEditingPrep, setIsEditingPrep] = useState(false);

  // Start Fresh Profile Modal State
  const [showFreshModal, setShowFreshModal] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

  // Form States
  const [personalForm, setPersonalForm] = useState({
    fullName: "",
    email: "",
    college: "",
    degree: "",
    branch: "",
    graduationYear: 2026,
  });

  const [goalForm, setGoalForm] = useState<{
    careerPath: string;
    targetRole: string;
    placementTimeline: string;
    companyType: TargetCompanyType;
  }>({
    careerPath: "",
    targetRole: "",
    placementTimeline: "",
    companyType: "Any",
  });

  const [prepForm, setPrepForm] = useState<PreparationSelfAssessment>({
    programming: "Beginner",
    dsa: "Beginner",
    coreCS: "Beginner",
    development: "Beginner",
    projects: "Beginner",
    aptitude: "Beginner",
    communication: "Beginner",
    resume: "Beginner",
    interview: "Beginner",
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const data = getStoredProfile();
    setProfile(data);
    if (data) {
      setPersonalForm({ ...data.personal });
      setGoalForm({
        careerPath: data.careerGoal.careerPath,
        targetRole: data.careerGoal.targetRole,
        placementTimeline: data.careerGoal.placementTimeline,
        companyType: (data.careerGoal.companyType as TargetCompanyType) || "Any",
      });
      if (data.preparation) {
        setPrepForm({ ...data.preparation });
      }
    }
    setIsLoaded(true);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleSavePersonal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    const updated: CareerPilotProfile = {
      ...profile,
      version: 1,
      personal: {
        fullName: personalForm.fullName,
        email: personalForm.email,
        college: personalForm.college,
        degree: personalForm.degree,
        branch: personalForm.branch,
        graduationYear: Number(personalForm.graduationYear) || 2026,
      },
      updatedAt: new Date().toISOString(),
    };
    saveProfile(updated);
    setProfile(updated);
    setIsEditingPersonal(false);
    showToast("Personal & academic details updated!");
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    const updated: CareerPilotProfile = {
      ...profile,
      version: 1,
      careerGoal: {
        careerPath: goalForm.careerPath,
        targetRole: goalForm.targetRole,
        placementTimeline: goalForm.placementTimeline,
        companyType: goalForm.companyType,
      },
      updatedAt: new Date().toISOString(),
    };
    saveProfile(updated);
    setProfile(updated);
    setIsEditingGoal(false);
    showToast("Active placement target goal updated!");
  };

  const handleSavePrep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    const updated: CareerPilotProfile = {
      ...profile,
      version: 1,
      preparation: {
        ...prepForm,
      },
      updatedAt: new Date().toISOString(),
    };
    saveProfile(updated);
    setProfile(updated);
    setIsEditingPrep(false);
    showToast("Baseline preparation levels updated!");
  };

  const handleConfirmFreshProfile = () => {
    try {
      setIsResetting(true);
      setResetError(null);
      resetToFreshProfile();
      router.push("/onboarding");
    } catch (err) {
      console.error("[profile] Failed to reset profile:", err);
      setIsResetting(false);
      setResetError(
        err instanceof Error
          ? err.message
          : "Failed to reset student profile in LocalStorage. Your existing data remains intact."
      );
    }
  };

  if (!isLoaded) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-ink-muted">
        Loading student profile...
      </div>
    );
  }

  return (
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Toast Notification */}
      {toastMessage && (
        <div role="status" className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-md bg-ink-primary px-4 py-3 text-xs font-semibold text-white shadow-lg animate-in slide-in-from-bottom-2">
          <Check className="h-4 w-4 text-success" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-micro text-accent-steel">PROFILE & CAREER PREFERENCES</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink-primary">
            Student Profile
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Manage your personal, academic, and target career goals. Updates persist locally and synchronize across modules.
          </p>
        </div>

        {profile && (
          <div className="flex flex-col w-full sm:w-auto sm:flex-row sm:items-center gap-2.5">
            <Link
              href="/onboarding"
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-ink-secondary transition-colors hover:border-accent-steel hover:text-ink-primary whitespace-nowrap"
              title="Edit your existing personal and career profile while preserving all roadmap and preparation progress"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Edit Profile & Goals</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setResetError(null);
                setShowFreshModal(true);
              }}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-accent-terracotta/30 bg-accent-terracotta/10 px-4 py-2.5 text-sm font-semibold text-accent-terracotta transition-colors hover:bg-accent-terracotta hover:text-white cursor-pointer whitespace-nowrap"
              title="Permanently replace local data and start a new student profile"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Start Fresh Profile</span>
            </button>
          </div>
        )}
      </div>

      {profile ? (
        <div className="space-y-6">
          {/* 1. Identity & Academic Card */}
          <Card className="rounded-lg p-5 shadow-none sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-hairline pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-accent-steel text-white flex items-center justify-center text-base font-bold shadow-xs">
                  {profile.personal.fullName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-ink-primary">
                    {profile.personal.fullName}
                  </h2>
                  <p className="text-xs text-ink-secondary">
                    {profile.personal.email || "No email provided"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingPersonal(true)}
                  data-testid="edit-personal-button"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-border-hairline bg-surface px-3 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-accent-steel hover:text-accent-steel cursor-pointer"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                  <span>Edit Personal Info</span>
                </button>
                <Badge variant="success">Saved in Browser</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border-hairline border-t border-border-hairline pt-4 text-xs">
              <div className="py-2 sm:py-0 sm:pr-4">
                <span className="text-ink-muted block mb-1">College / Institute</span>
                <span className="font-semibold text-ink-primary">{profile.personal.college || "Not provided"}</span>
              </div>
              <div className="py-2 sm:py-0 sm:px-4">
                <span className="text-ink-muted block mb-1">Degree & Branch</span>
                <span className="font-semibold text-ink-primary">
                  {profile.personal.degree || "Degree not provided"}{profile.personal.branch ? ` • ${profile.personal.branch}` : ""}
                </span>
              </div>
              <div className="py-2 sm:py-0 sm:pl-4">
                <span className="text-ink-muted block mb-1">Graduation Year</span>
                <span className="font-semibold text-ink-primary">{profile.personal.graduationYear ? `Class of ${profile.personal.graduationYear}` : "Not provided"}</span>
              </div>
            </div>
          </Card>

          {/* 2. Career Goal Card */}
          <Card className="rounded-lg p-5 shadow-none sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-hairline pb-3 mb-4">
              <h3 className="text-base font-bold text-ink-primary flex items-center gap-2">
                <Target className="h-5 w-5 text-accent-steel" />
                {profile.careerGoal.targetRole ? "Active Placement Goal" : "Career Goal"}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingGoal(true)}
                  data-testid="edit-goal-button"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-border-hairline bg-surface px-3 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-accent-steel hover:text-accent-steel cursor-pointer"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                  <span>Edit Career Goal</span>
                </button>
                {profile.careerGoal.careerPath && <Badge variant="accent">{profile.careerGoal.careerPath}</Badge>}
              </div>
            </div>

            {!profile.careerGoal.targetRole && (
              <p className="mb-4 rounded-md border border-border-hairline bg-surface-subtle px-3.5 py-3 text-sm leading-6 text-ink-secondary">
                Choose a target role to personalize your roadmap, skill view and placement readiness report.
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border-hairline border-t border-border-hairline pt-4 text-xs">
              <div className="py-2 sm:py-0 sm:pr-4">
                <span className="text-ink-muted block mb-1 flex items-center gap-1">
                  <Target className="h-3 w-3 text-accent-steel" />
                  Target Role
                </span>
                <span className="font-bold text-sm text-ink-primary">{profile.careerGoal.targetRole || "No target role selected"}</span>
              </div>
              <div className="py-2 sm:py-0 sm:px-4">
                <span className="text-ink-muted block mb-1 flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-info" />
                  Placement Timeline
                </span>
                <span className="font-semibold text-ink-primary">{profile.careerGoal.placementTimeline}</span>
              </div>
              <div className="py-2 sm:py-0 sm:pl-4">
                <span className="text-ink-muted block mb-1 flex items-center gap-1">
                  <Building2 className="h-3 w-3 text-warning" />
                  Target Company Type
                </span>
                <span className="font-semibold text-ink-primary">
                  {profile.careerGoal.companyType || "Any Tech Company"}
                </span>
              </div>
            </div>
          </Card>

          {/* 3. Preparation Baseline Self-Assessment Card */}
          <Card className="rounded-lg p-5 shadow-none sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:items-center justify-between gap-3 border-b border-border-hairline pb-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-ink-primary">
                  Baseline Self-Assessment Levels
                </h3>
                <p className="text-xs text-ink-secondary mt-0.5">
                  Initial self-evaluated proficiency across the 9 curriculum domains.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditingPrep(true)}
                data-testid="edit-prep-button"
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md border border-border-hairline bg-surface px-3 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-accent-steel hover:text-accent-steel cursor-pointer"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>Edit Baselines</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 divide-y sm:divide-y divide-border-hairline border-t border-border-hairline pt-2 text-xs">
              {Object.entries(profile.preparation || {}).map(([category, level]) => (
                <div
                  key={category}
                  className="flex items-center justify-between py-2.5 px-3"
                >
                  <span className="capitalize font-medium text-ink-primary truncate">
                    {category === "coreCS" ? "Core CS" : category === "dsa" ? "DSA" : category}
                  </span>
                  <Badge variant={level === "Advanced" ? "success" : level === "Intermediate" ? "accent" : "secondary"}>
                    {level}
                  </Badge>
                </div>
              ))}
              {Object.keys(profile.preparation || {}).length === 0 && (
                <p className="col-span-full rounded-md border border-border-hairline bg-surface-subtle px-3 py-4 text-sm text-ink-secondary">
                  No baseline assessments are stored yet. Add your starting levels when you are ready.
                </p>
              )}
            </div>
          </Card>
        </div>
      ) : (
        <Card className="rounded-lg border-dashed p-8 text-center shadow-none sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-steel-subtle text-accent-steel mb-4">
            <User className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl">No Profile Configured Yet</CardTitle>
          <CardDescription className="mt-2 max-w-md mx-auto">
            Set up your academic information, target career role, and baseline preparation in onboarding to unlock your personalized roadmap.
          </CardDescription>
          <div className="mt-6">
            <Link
              href="/onboarding"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover"
            >
              <span>Start Onboarding</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Card>
      )}

      {/* ========================================================================= */}
      {/* EDIT MODAL 1: Personal & Academic Info */}
      {/* ========================================================================= */}
      {isEditingPersonal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsEditingPersonal(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-personal-title"
            className="relative w-full max-w-lg rounded-2xl bg-surface p-6 shadow-2xl border border-border-hairline space-y-5 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-border-hairline pb-3">
              <h3 id="modal-personal-title" className="text-base font-bold text-ink-primary">
                Edit Personal & Academic Details
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingPersonal(false)}
                className="rounded-lg p-1 text-ink-muted hover:text-ink-primary hover:bg-surface-subtle"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSavePersonal} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-ink-primary mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={personalForm.fullName}
                  onChange={(e) => setPersonalForm({ ...personalForm, fullName: e.target.value })}
                  className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                />
              </div>

              <div>
                <label className="block font-bold text-ink-primary mb-1">Email Address</label>
                <input
                  type="email"
                  value={personalForm.email}
                  onChange={(e) => setPersonalForm({ ...personalForm, email: e.target.value })}
                  className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-ink-primary mb-1">College / Institute</label>
                  <input
                    type="text"
                    required
                    value={personalForm.college}
                    onChange={(e) => setPersonalForm({ ...personalForm, college: e.target.value })}
                    className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                  />
                </div>
                <div>
                  <label className="block font-bold text-ink-primary mb-1">Degree</label>
                  <input
                    type="text"
                    required
                    value={personalForm.degree}
                    onChange={(e) => setPersonalForm({ ...personalForm, degree: e.target.value })}
                    className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-ink-primary mb-1">Department / Branch</label>
                  <input
                    type="text"
                    required
                    value={personalForm.branch}
                    onChange={(e) => setPersonalForm({ ...personalForm, branch: e.target.value })}
                    className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                  />
                </div>
                <div>
                  <label className="block font-bold text-ink-primary mb-1">Graduation Year</label>
                  <input
                    type="number"
                    required
                    value={personalForm.graduationYear}
                    onChange={(e) => setPersonalForm({ ...personalForm, graduationYear: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-border-hairline">
                <button
                  type="button"
                  onClick={() => setIsEditingPersonal(false)}
                  className="rounded-xl border border-border-hairline px-4 py-2 text-xs font-semibold text-ink-secondary hover:text-ink-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-11 rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover"
                >
                  Save Personal Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* EDIT MODAL 2: Career Goal */}
      {/* ========================================================================= */}
      {isEditingGoal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsEditingGoal(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-goal-title"
            className="relative w-full max-w-lg rounded-2xl bg-surface p-6 shadow-2xl border border-border-hairline space-y-5 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-border-hairline pb-3">
              <h3 id="modal-goal-title" className="text-base font-bold text-ink-primary">
                Edit Active Placement Target
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingGoal(false)}
                className="rounded-lg p-1 text-ink-muted hover:text-ink-primary hover:bg-surface-subtle"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveGoal} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-ink-primary mb-1">Target Role</label>
                <input
                  type="text"
                  required
                  value={goalForm.targetRole}
                  onChange={(e) => setGoalForm({ ...goalForm, targetRole: e.target.value })}
                  className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                />
              </div>

              <div>
                <label className="block font-bold text-ink-primary mb-1">Career Path</label>
                <input
                  type="text"
                  required
                  value={goalForm.careerPath}
                  onChange={(e) => setGoalForm({ ...goalForm, careerPath: e.target.value })}
                  className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-ink-primary mb-1">Placement Timeline</label>
                  {(() => {
                    const validTimelines = generatePlacementTimelines(profile?.personal?.graduationYear || 2027);
                    return validTimelines.length > 0 ? (
                      <select
                        required
                        value={goalForm.placementTimeline}
                        onChange={(e) => setGoalForm({ ...goalForm, placementTimeline: e.target.value })}
                        className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                      >
                        {!validTimelines.includes(goalForm.placementTimeline) && goalForm.placementTimeline && (
                          <option value={goalForm.placementTimeline}>{goalForm.placementTimeline} (Current)</option>
                        )}
                        {validTimelines.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        required
                        value={goalForm.placementTimeline}
                        onChange={(e) => setGoalForm({ ...goalForm, placementTimeline: e.target.value })}
                        className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                      />
                    );
                  })()}
                </div>
                <div>
                  <label className="block font-bold text-ink-primary mb-1">Company Type</label>
                  <select
                    value={goalForm.companyType}
                    onChange={(e) => setGoalForm({ ...goalForm, companyType: e.target.value as TargetCompanyType })}
                    className="w-full rounded-xl border border-border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent-steel focus:outline-none focus:ring-1 focus:ring-accent-steel"
                  >
                    <option value="Product Company">Product Company</option>
                    <option value="Service Company">Service Company</option>
                    <option value="Startup">Startup</option>
                    <option value="Any">Any</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-border-hairline">
                <button
                  type="button"
                  onClick={() => setIsEditingGoal(false)}
                  className="rounded-xl border border-border-hairline px-4 py-2 text-xs font-semibold text-ink-secondary hover:text-ink-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-11 rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover"
                >
                  Save Placement Target
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* EDIT MODAL 3: Baseline Preparation Levels */}
      {/* ========================================================================= */}
      {isEditingPrep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsEditingPrep(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-prep-title"
            className="relative w-full max-w-lg rounded-2xl bg-surface p-6 shadow-2xl border border-border-hairline space-y-5 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-border-hairline pb-3 sticky top-0 bg-surface z-10">
              <h3 id="modal-prep-title" className="text-base font-bold text-ink-primary">
                Edit Baseline Preparation Levels
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingPrep(false)}
                className="rounded-lg p-1 text-ink-muted hover:text-ink-primary hover:bg-surface-subtle"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSavePrep} className="space-y-3 text-xs">
              {(Object.keys(prepForm) as Array<keyof PreparationSelfAssessment>).map((cat) => (
                <div key={cat} className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-xl border border-border-hairline bg-surface-subtle/50 gap-2">
                  <span className="font-semibold text-ink-primary capitalize">
                    {cat === "coreCS" ? "Core CS" : cat === "dsa" ? "DSA" : cat}
                  </span>
                  <div className="grid grid-cols-4 sm:flex items-center gap-1">
                    {(["Beginner", "Developing", "Intermediate", "Advanced"] as PreparationLevel[]).map((lvl) => (
                      <button
                        type="button"
                        key={lvl}
                        onClick={() => setPrepForm({ ...prepForm, [cat]: lvl })}
                        className={`px-2 py-1 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer text-center ${
                          prepForm[cat] === lvl
                            ? "bg-accent-steel text-white shadow-2xs"
                            : "bg-surface text-ink-secondary border border-border-hairline hover:border-accent-steel/40"
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pt-3 flex justify-end gap-2 border-t border-border-hairline">
                <button
                  type="button"
                  onClick={() => setIsEditingPrep(false)}
                  className="rounded-xl border border-border-hairline px-4 py-2 text-xs font-semibold text-ink-secondary hover:text-ink-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-11 rounded-md bg-accent-terracotta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-terracotta-hover"
                >
                  Save Baseline Levels
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CONFIRMATION MODAL: Start Fresh Profile */}
      {/* ========================================================================= */}
      {showFreshModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => !isResetting && setShowFreshModal(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-fresh-title"
            aria-describedby="modal-fresh-desc"
            className="relative w-full max-w-md rounded-2xl bg-surface p-6 shadow-2xl border border-border-hairline space-y-4 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-accent-terracotta/10 p-2 text-accent-terracotta shrink-0 mt-0.5">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 id="modal-fresh-title" className="text-base font-bold text-ink-primary">
                  Start a fresh student profile?
                </h3>
                <p id="modal-fresh-desc" className="text-xs text-ink-secondary leading-relaxed">
                  This will permanently replace the CareerPilot preparation data currently stored in this browser, including roadmap progress, completed tasks, skills, evidence, achievements, and activity history. Your browser&apos;s other data will not be affected.
                </p>
              </div>
            </div>

            {resetError && (
              <div
                role="alert"
                aria-live="assertive"
                className="rounded-lg bg-warning-lightest p-3 text-xs text-warning-foreground border border-warning/30"
              >
                {resetError}
              </div>
            )}

            <div className="pt-2 flex justify-end gap-2.5 border-t border-border-hairline">
              <button
                type="button"
                disabled={isResetting}
                onClick={() => setShowFreshModal(false)}
                className="inline-flex min-h-10 items-center justify-center rounded-xl border border-border-hairline px-4 py-2 text-xs font-semibold text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle transition-colors disabled:opacity-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isResetting}
                onClick={handleConfirmFreshProfile}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md bg-accent-terracotta px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-terracotta-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-terracotta focus-visible:ring-offset-2 disabled:opacity-50 cursor-pointer"
              >
                {isResetting ? (
                  <span>Resetting...</span>
                ) : (
                  <>
                    <UserPlus className="h-3.5 w-3.5" />
                    <span>Start Fresh Profile</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
