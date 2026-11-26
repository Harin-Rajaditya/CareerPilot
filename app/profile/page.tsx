"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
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
} from "lucide-react";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  CareerPilotProfile,
  TargetCompanyType,
  PreparationLevel,
  PreparationSelfAssessment,
} from "@/types";
import { getStoredProfile, saveProfile } from "@/lib/storage";

export default function ProfilePage(): React.JSX.Element {
  const [profile, setProfile] = useState<CareerPilotProfile | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Edit Modals State
  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [isEditingPrep, setIsEditingPrep] = useState(false);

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
    careerPath: "Technical / Software Engineering",
    targetRole: "Software Development Engineer (SDE)",
    placementTimeline: "6 Months",
    companyType: "Product Company",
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
        companyType: (data.careerGoal.companyType as TargetCompanyType) || "Product Company",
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

  if (!isLoaded) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-text-muted">
        Loading student profile...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-text-darkest px-4 py-3 text-xs font-semibold text-white shadow-xl animate-in slide-in-from-bottom-2">
          <Check className="h-4 w-4 text-success" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-accent-muted px-3.5 py-1 text-xs font-semibold text-accent mb-2">
            <User className="h-3.5 w-3.5" />
            <span>Profile & Career Preferences</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-text-darkest">
            Student Profile
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage your personal, academic, and target career goals. Updates persist locally and synchronize across modules.
          </p>
        </div>

        {profile && (
          <Link
            href="/onboarding"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-semibold text-text-secondary hover:text-text-primary hover:border-accent shadow-xs transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Re-run Onboarding</span>
          </Link>
        )}
      </div>

      {profile ? (
        <div className="space-y-6">
          {/* 1. Identity & Academic Card */}
          <Card className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-base font-bold shadow-xs">
                  {profile.personal.fullName.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-text-darkest">
                    {profile.personal.fullName}
                  </h2>
                  <p className="text-xs text-text-secondary">
                    {profile.personal.email || "No email provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingPersonal(true)}
                  data-testid="edit-personal-button"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-darkest hover:border-accent hover:text-accent shadow-2xs transition-colors cursor-pointer"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                  <span>Edit Personal Info</span>
                </button>
                <Badge variant="success">Saved in Browser</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="rounded-xl bg-surface-secondary/60 p-3.5 border border-border">
                <span className="text-text-muted block mb-1">College / Institute</span>
                <span className="font-semibold text-text-primary">{profile.personal.college}</span>
              </div>
              <div className="rounded-xl bg-surface-secondary/60 p-3.5 border border-border">
                <span className="text-text-muted block mb-1">Degree & Branch</span>
                <span className="font-semibold text-text-primary">
                  {profile.personal.degree} • {profile.personal.branch}
                </span>
              </div>
              <div className="rounded-xl bg-surface-secondary/60 p-3.5 border border-border">
                <span className="text-text-muted block mb-1">Graduation Year</span>
                <span className="font-semibold text-text-primary">Class of {profile.personal.graduationYear}</span>
              </div>
            </div>
          </Card>

          {/* 2. Career Goal Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
              <h3 className="text-base font-bold text-text-darkest flex items-center gap-2">
                <Target className="h-5 w-5 text-accent" />
                Active Placement Goal
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingGoal(true)}
                  data-testid="edit-goal-button"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-darkest hover:border-accent hover:text-accent shadow-2xs transition-colors cursor-pointer"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                  <span>Edit Career Goal</span>
                </button>
                <Badge variant="accent">{profile.careerGoal.careerPath}</Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="rounded-xl bg-surface-secondary/60 p-3.5 border border-border">
                <span className="text-text-muted block mb-1 flex items-center gap-1">
                  <Target className="h-3 w-3 text-accent" />
                  Target Role
                </span>
                <span className="font-bold text-sm text-accent">{profile.careerGoal.targetRole}</span>
              </div>
              <div className="rounded-xl bg-surface-secondary/60 p-3.5 border border-border">
                <span className="text-text-muted block mb-1 flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-info" />
                  Placement Timeline
                </span>
                <span className="font-semibold text-text-primary">{profile.careerGoal.placementTimeline}</span>
              </div>
              <div className="rounded-xl bg-surface-secondary/60 p-3.5 border border-border">
                <span className="text-text-muted block mb-1 flex items-center gap-1">
                  <Building2 className="h-3 w-3 text-warning" />
                  Target Company Type
                </span>
                <span className="font-semibold text-text-primary">
                  {profile.careerGoal.companyType || "Any Tech Company"}
                </span>
              </div>
            </div>
          </Card>

          {/* 3. Preparation Baseline Self-Assessment Card */}
          <Card className="p-6">
            <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-text-darkest">
                  Baseline Self-Assessment Levels
                </h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Initial self-evaluated proficiency across the 9 curriculum domains.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditingPrep(true)}
                data-testid="edit-prep-button"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-darkest hover:border-accent hover:text-accent shadow-2xs transition-colors cursor-pointer"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>Edit Baselines</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              {Object.entries(profile.preparation).map(([category, level]) => (
                <div
                  key={category}
                  className="rounded-xl bg-surface-secondary/60 border border-border-light p-3 flex items-center justify-between"
                >
                  <span className="capitalize font-medium text-text-primary truncate">
                    {category === "coreCS" ? "Core CS" : category === "dsa" ? "DSA" : category}
                  </span>
                  <Badge variant={level === "Advanced" ? "success" : level === "Intermediate" ? "accent" : "secondary"}>
                    {level}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : (
        <Card className="text-center p-12 border-dashed">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-muted text-accent mb-4">
            <User className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl">No Profile Configured Yet</CardTitle>
          <CardDescription className="mt-2 max-w-md mx-auto">
            Set up your academic information, target career role, and baseline preparation in onboarding to unlock your personalized roadmap.
          </CardDescription>
          <div className="mt-6">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-accent-hover transition-colors"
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
            className="relative w-full max-w-lg rounded-2xl bg-surface p-6 shadow-2xl border border-border space-y-5 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 id="modal-personal-title" className="text-base font-bold text-text-darkest">
                Edit Personal & Academic Details
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingPersonal(false)}
                className="rounded-lg p-1 text-text-muted hover:text-text-primary hover:bg-surface-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSavePersonal} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-text-darkest mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={personalForm.fullName}
                  onChange={(e) => setPersonalForm({ ...personalForm, fullName: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block font-bold text-text-darkest mb-1">Email Address</label>
                <input
                  type="email"
                  value={personalForm.email}
                  onChange={(e) => setPersonalForm({ ...personalForm, email: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-text-darkest mb-1">College / Institute</label>
                  <input
                    type="text"
                    required
                    value={personalForm.college}
                    onChange={(e) => setPersonalForm({ ...personalForm, college: e.target.value })}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block font-bold text-text-darkest mb-1">Degree</label>
                  <input
                    type="text"
                    required
                    value={personalForm.degree}
                    onChange={(e) => setPersonalForm({ ...personalForm, degree: e.target.value })}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-text-darkest mb-1">Department / Branch</label>
                  <input
                    type="text"
                    required
                    value={personalForm.branch}
                    onChange={(e) => setPersonalForm({ ...personalForm, branch: e.target.value })}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block font-bold text-text-darkest mb-1">Graduation Year</label>
                  <input
                    type="number"
                    required
                    value={personalForm.graduationYear}
                    onChange={(e) => setPersonalForm({ ...personalForm, graduationYear: Number(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => setIsEditingPersonal(false)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-text-secondary hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white hover:bg-accent-hover"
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
            className="relative w-full max-w-lg rounded-2xl bg-surface p-6 shadow-2xl border border-border space-y-5 animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 id="modal-goal-title" className="text-base font-bold text-text-darkest">
                Edit Active Placement Target
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingGoal(false)}
                className="rounded-lg p-1 text-text-muted hover:text-text-primary hover:bg-surface-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveGoal} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-text-darkest mb-1">Target Role</label>
                <input
                  type="text"
                  required
                  value={goalForm.targetRole}
                  onChange={(e) => setGoalForm({ ...goalForm, targetRole: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block font-bold text-text-darkest mb-1">Career Path</label>
                <input
                  type="text"
                  required
                  value={goalForm.careerPath}
                  onChange={(e) => setGoalForm({ ...goalForm, careerPath: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-text-darkest mb-1">Placement Timeline</label>
                  <input
                    type="text"
                    required
                    value={goalForm.placementTimeline}
                    onChange={(e) => setGoalForm({ ...goalForm, placementTimeline: e.target.value })}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block font-bold text-text-darkest mb-1">Company Type</label>
                  <select
                    value={goalForm.companyType}
                    onChange={(e) => setGoalForm({ ...goalForm, companyType: e.target.value as TargetCompanyType })}
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  >
                    <option value="Product Company">Product Company</option>
                    <option value="Service Company">Service Company</option>
                    <option value="Startup">Startup</option>
                    <option value="Any">Any</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => setIsEditingGoal(false)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-text-secondary hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white hover:bg-accent-hover"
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
            className="relative w-full max-w-lg rounded-2xl bg-surface p-6 shadow-2xl border border-border space-y-5 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-border pb-3 sticky top-0 bg-surface z-10">
              <h3 id="modal-prep-title" className="text-base font-bold text-text-darkest">
                Edit Baseline Preparation Levels
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingPrep(false)}
                className="rounded-lg p-1 text-text-muted hover:text-text-primary hover:bg-surface-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSavePrep} className="space-y-3 text-xs">
              {(Object.keys(prepForm) as Array<keyof PreparationSelfAssessment>).map((cat) => (
                <div key={cat} className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-xl border border-border bg-surface-secondary/50 gap-2">
                  <span className="font-semibold text-text-darkest capitalize">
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
                            ? "bg-accent text-white shadow-2xs"
                            : "bg-surface text-text-secondary border border-border hover:border-accent/40"
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pt-3 flex justify-end gap-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => setIsEditingPrep(false)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-text-secondary hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-accent px-4 py-2 text-xs font-bold text-white hover:bg-accent-hover"
                >
                  Save Baseline Levels
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
