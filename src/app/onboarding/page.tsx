"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";
import { updateUserProfile, uploadDocument, calculateProfileCompleteness } from "@/lib/user.service";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import DocumentUpload from "@/components/ui/DocumentUpload";
import { CITIES, DISTRICTS } from "@/config/geography";
import type { City, DocumentType } from "@/types";
import FadeIn from "@/components/motion/FadeIn";

export default function OnboardingPage() {
  const { user, profile } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form state
  const [city, setCity] = useState<City>(profile?.relocation_city || "berlin");
  const [budgetMin, setBudgetMin] = useState(profile?.budget_min?.toString() || "");
  const [budgetMax, setBudgetMax] = useState(profile?.budget_max?.toString() || "");
  const [budgetError, setBudgetError] = useState("");
  const [moveInDate, setMoveInDate] = useState(profile?.move_in_date || "");
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>(profile?.preferred_districts || []);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  const toggleDistrict = (district: string) => {
    setSelectedDistricts((prev) =>
      prev.includes(district) ? prev.filter((d) => d !== district) : [...prev, district]
    );
  };

  const handleNext = async () => {
    if (step < 4) {
      // Validate budget on step 2
      if (step === 2) {
        const min = parseInt(budgetMin) || 0;
        const max = parseInt(budgetMax) || 0;
        if (min > 0 && max > 0 && min > max) {
          setBudgetError("Minimum rent cannot exceed maximum");
          return;
        }
        setBudgetError("");
      }

      // Save progress at each step
      setLoading(true);
      try {
        if (step === 1) {
          await updateUserProfile(user.uid, { relocation_city: city });
        } else if (step === 2) {
          await updateUserProfile(user.uid, {
            budget_min: parseInt(budgetMin) || 0,
            budget_max: parseInt(budgetMax) || 0,
            move_in_date: moveInDate,
          });
        } else if (step === 3) {
          await updateUserProfile(user.uid, { preferred_districts: selectedDistricts });
        }
      } catch (err) {
        console.error("Failed to save:", err);
      }
      setLoading(false);
      setStep(step + 1);
    }
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      const completeness = calculateProfileCompleteness({
        ...profile,
        relocation_city: city,
        budget_min: parseInt(budgetMin) || 0,
        budget_max: parseInt(budgetMax) || 0,
        move_in_date: moveInDate,
        preferred_districts: selectedDistricts,
      });
      await updateUserProfile(user.uid, {
        profile_completeness_score: completeness,
      });
    } catch (err) {
      console.error("Failed to save:", err);
    }
    setLoading(false);
    router.push("/dashboard");
  };

  const handleDocumentUpload = async (file: File, type: DocumentType) => {
    await uploadDocument(user.uid, file, type);
  };

  const stepLabels = ["City", "Budget", "Districts", "Documents"];

  return (
    <div className="py-8">
      <div className="w-full max-w-lg mx-auto">
        {/* Logo header */}
        <div className="flex justify-center mb-4">
          <Image src="/logo.png" alt="HomeDash" width={48} height={48} className="w-12 h-12" />
        </div>

        {/* Profile completeness context */}
        <div className="text-center mb-6">
          <h1 className="text-xl font-bold text-primary-900">Complete your profile</h1>
          <p className="text-sm text-gray-500 mt-1">Get better matches by telling us about your preferences</p>
        </div>

        {/* Progress bar with labels */}
        <div className="flex items-center gap-2 mb-2">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex-1 flex items-center">
              <div
                aria-current={s === step ? "step" : undefined}
                className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                  s <= step ? "bg-primary-500" : s === step + 1 ? "bg-primary-300/30" : "bg-gray-200"
                }`}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between mb-8">
          {stepLabels.map((label, i) => (
            <span key={label} className={`text-xs font-medium ${i + 1 <= step ? "text-primary-500" : "text-gray-400"}`}>
              {label}
            </span>
          ))}
        </div>

        <Card padding="lg">
          {/* Step 1: City */}
          {step === 1 && (
            <FadeIn key="step-1">
            <div>
              <h2 className="text-xl font-bold text-primary-900 mb-2">Where are you moving?</h2>
              <p className="text-sm text-gray-500 mb-6">Select your target city in Germany</p>
              <div className="grid grid-cols-1 gap-3">
                {CITIES.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setCity(c.value)}
                    className={`p-4 rounded-card border-2 text-left transition-colors ${
                      city === c.value
                        ? "border-primary-500 bg-primary-100"
                        : "border-gray-200 hover:border-primary-300"
                    }`}
                  >
                    <span className="font-semibold text-primary-900">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>
            </FadeIn>
          )}

          {/* Step 2: Budget & Dates */}
          {step === 2 && (
            <FadeIn key="step-2">
            <div>
              <h2 className="text-xl font-bold text-primary-900 mb-2">Budget & Timeline</h2>
              <p className="text-sm text-gray-500 mb-6">Set your monthly rent range and move-in date</p>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    id="budgetMin"
                    label="Min rent (€/month)"
                    type="number"
                    placeholder="400"
                    value={budgetMin}
                    onChange={(e) => {
                      setBudgetMin(e.target.value);
                      setBudgetError("");
                    }}
                  />
                  <Input
                    id="budgetMax"
                    label="Max rent (€/month)"
                    type="number"
                    placeholder="1200"
                    value={budgetMax}
                    onChange={(e) => {
                      setBudgetMax(e.target.value);
                      setBudgetError("");
                    }}
                  />
                </div>
                {budgetError && (
                  <p className="text-sm text-danger">{budgetError}</p>
                )}
                <Input
                  id="moveInDate"
                  label="Earliest move-in date"
                  type="date"
                  value={moveInDate}
                  onChange={(e) => setMoveInDate(e.target.value)}
                />
              </div>
            </div>
            </FadeIn>
          )}

          {/* Step 3: Districts */}
          {step === 3 && (
            <FadeIn key="step-3">
            <div>
              <h2 className="text-xl font-bold text-primary-900 mb-2">Preferred Districts</h2>
              <p className="text-sm text-gray-500 mb-6">
                Select districts in {city.charAt(0).toUpperCase() + city.slice(1)} you&apos;re interested in
              </p>
              <div className="flex flex-wrap gap-2">
                {DISTRICTS[city].map((district) => (
                  <button
                    key={district}
                    onClick={() => toggleDistrict(district)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                      selectedDistricts.includes(district)
                        ? "bg-primary-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {district}
                  </button>
                ))}
              </div>
              {selectedDistricts.length > 0 ? (
                <p className="mt-4 text-sm text-gray-500">
                  {selectedDistricts.length} district{selectedDistricts.length !== 1 ? "s" : ""} selected
                </p>
              ) : (
                <p className="mt-4 text-sm text-gray-400">
                  No preference? You&apos;ll see listings across all of {city.charAt(0).toUpperCase() + city.slice(1)}.
                </p>
              )}
            </div>
            </FadeIn>
          )}

          {/* Step 4: Documents */}
          {step === 4 && (
            <FadeIn key="step-4">
            <div>
              <h2 className="text-xl font-bold text-primary-900 mb-2">Upload Documents</h2>
              <p className="text-sm text-gray-500 mb-6">
                These strengthen your applications. You can skip and add later.
              </p>
              <DocumentUpload onUpload={handleDocumentUpload} />
            </div>
            </FadeIn>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {step > 1 ? (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            ) : (
              <div />
            )}
            {step < 4 ? (
              <Button onClick={handleNext} isLoading={loading}>
                Next
              </Button>
            ) : (
              <Button onClick={handleFinish} isLoading={loading}>
                Finish setup
              </Button>
            )}
          </div>
        </Card>

        {step === 4 && (
          <button
            onClick={handleFinish}
            className="w-full mt-4 text-center text-sm text-gray-400 hover:text-gray-600"
          >
            Skip for now
          </button>
        )}
      </div>
    </div>
  );
}
