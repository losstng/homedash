"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ListingSelector from "@/components/applications/ListingSelector";
import GenerationProgress from "@/components/applications/GenerationProgress";
import type { GenerationItem } from "@/components/applications/GenerationProgress";
import ApplicationReview from "@/components/applications/ApplicationReview";
import type { GeneratedApplication } from "@/components/applications/ApplicationReview";
import { useSubscription } from "@/hooks/useSubscription";
import { useAuth } from "@/hooks/useAuth";
import { generateSeedListings } from "@/mocks/listings";
import { generateMockApplicationDe, generateMockApplicationEn } from "@/mocks/applications";
import type { Listing } from "@/types";
import FadeIn from "@/components/motion/FadeIn";
import ProgressBar from "@/components/ui/ProgressBar";

type Step = 1 | 2 | 3;

export default function GenerateApplicationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { profile } = useAuth();
  const { applicationsRemaining, isFreeTier, canCreateApplication } = useSubscription();

  const [step, setStep] = useState<Step>(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  // Step 2 state
  const [generationItems, setGenerationItems] = useState<GenerationItem[]>([]);
  const [currentGenIndex, setCurrentGenIndex] = useState(0);

  // Step 3 state
  const [generatedApps, setGeneratedApps] = useState<GeneratedApplication[]>([]);

  // Load listings
  const listings = generateSeedListings();

  // Pre-select listing from query param
  useEffect(() => {
    const preselect = searchParams.get("listing");
    if (preselect && listings.some((l) => l.id === preselect)) {
      setSelectedIds([preselect]);
    }
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  // Max batch size: 20 for paid, capped by remaining for free
  const maxBatch = isFreeTier ? Math.min(3, applicationsRemaining) : 20;

  const selectedListings = listings.filter((l) => selectedIds.includes(l.id));

  // --- Step 2: Generate sequentially ---
  const startGeneration = useCallback(() => {
    const items: GenerationItem[] = selectedListings.map((l) => ({
      listingId: l.id,
      listing: l,
      status: "pending" as const,
    }));
    setGenerationItems(items);
    setCurrentGenIndex(0);
    setStep(2);
  }, [selectedListings]);

  // C3: Staged generation timing with visible progress (3-4 seconds)
  // Note: we check item status at effect entry only; subsequent stage updates use functional setState
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (step !== 2) return;
    if (currentGenIndex >= generationItems.length) return;
    const current = generationItems[currentGenIndex];
    if (current.status !== "pending") return;

    // Mark as generating with first stage
    setGenerationItems((prev) =>
      prev.map((item, i) => (i === currentGenIndex ? { ...item, status: "generating", stage: "analyzing" as const } : item))
    );

    // Stage 1: "Analyzing listing..." → Stage 2 (0–1.5s)
    const stage1 = setTimeout(() => {
      setGenerationItems((prev) =>
        prev.map((item, i) => (i === currentGenIndex ? { ...item, stage: "generating" as const } : item))
      );
    }, 1500);

    // Stage 2: "Generating application..." → Stage 3 (1.5–3s)
    const stage2 = setTimeout(() => {
      setGenerationItems((prev) =>
        prev.map((item, i) => (i === currentGenIndex ? { ...item, stage: "formatting" as const } : item))
      );
    }, 3000);

    // Stage 3: "Formatting letter..." → Complete (3–4s)
    const stage3 = setTimeout(() => {
      setGenerationItems((prev) =>
        prev.map((item, i) => (i === currentGenIndex ? { ...item, status: "done", stage: undefined } : item))
      );
      setCurrentGenIndex((prev) => prev + 1);
    }, 4000);

    return () => {
      clearTimeout(stage1);
      clearTimeout(stage2);
      clearTimeout(stage3);
    };
  // Only re-run when step or currentGenIndex changes (not generationItems — that would cancel timers)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, currentGenIndex]);

  // Auto-advance to Step 3 when all done
  useEffect(() => {
    if (step !== 2) return;
    if (generationItems.length === 0) return;
    if (generationItems.every((i) => i.status === "done")) {
      // Build generated applications
      const apps: GeneratedApplication[] = generationItems.map((item) => ({
        listingId: item.listingId,
        listing: item.listing,
        textDe: generateMockApplicationDe(item.listing, profile || {}),
        textEn: generateMockApplicationEn(item.listing, profile || {}),
      }));
      setGeneratedApps(apps);

      // Small delay before advancing so user sees 100% progress
      const timer = setTimeout(() => setStep(3), 800);
      return () => clearTimeout(timer);
    }
  }, [step, generationItems, profile]);

  // --- Step 3 handlers ---
  const handleUpdateText = (listingId: string, lang: "de" | "en", text: string) => {
    setGeneratedApps((prev) =>
      prev.map((app) =>
        app.listingId === listingId
          ? { ...app, [lang === "de" ? "textDe" : "textEn"]: text }
          : app
      )
    );
  };

  const handleRegenerate = (listingId: string) => {
    const app = generatedApps.find((a) => a.listingId === listingId);
    if (!app) return;
    setGeneratedApps((prev) =>
      prev.map((a) =>
        a.listingId === listingId
          ? {
              ...a,
              textDe: generateMockApplicationDe(a.listing, profile || {}),
              textEn: generateMockApplicationEn(a.listing, profile || {}),
            }
          : a
      )
    );
  };

  const handleSaveAll = async () => {
    setSaving(true);
    // Mock save delay
    await new Promise((r) => setTimeout(r, 1500));
    setSaving(false);
    router.push("/applications");
  };

  const handleSendAll = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSaving(false);
    router.push("/applications");
  };

  // --- Redirect if can't create ---
  if (!canCreateApplication) {
    return (
        <div className="max-w-lg mx-auto text-center py-16">
          <div className="w-16 h-16 mx-auto bg-warning/10 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-primary-900">Application Limit Reached</h2>
          <p className="text-sm text-gray-500 mt-2">
            You&apos;ve used all your free applications. Upgrade to continue generating.
          </p>
          <div className="flex gap-3 justify-center mt-6">
            <Button variant="outline" onClick={() => router.push("/applications")}>
              View Applications
            </Button>
            <Button onClick={() => router.push("/pricing")}>
              Upgrade Plan
            </Button>
          </div>
        </div>
    );
  }

  const stepLabels = ["Select Listings", "Generating", "Review & Send"];

  return (
    <FadeIn>
      <div className="max-w-3xl mx-auto">
        <div className="space-y-6">
        {/* Page header */}
        <div>
          <button
            onClick={() => step === 1 ? router.push("/applications") : setStep((s) => Math.max(1, s - 1) as Step)}
            className="text-sm text-primary-500 hover:text-primary-700 flex items-center gap-1 mb-4"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {step === 1 ? "Back to Applications" : "Back"}
          </button>
          <h1 className="text-2xl font-bold text-primary-900">Generate Applications</h1>
          <p className="text-gray-500 mt-1">AI-powered German rental applications</p>
        </div>

        {/* Progress steps */}
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1">
              <div
                className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                  s <= step ? "bg-primary-500" : s === step + 1 ? "bg-primary-300/30" : "bg-gray-200"
                }`}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between -mt-4">
          {stepLabels.map((label, i) => (
            <span
              key={label}
              className={`text-xs font-medium ${i + 1 <= step ? "text-primary-500" : "text-gray-400"}`}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Subscription notice (free tier) */}
        {isFreeTier && step === 1 && (
          <div className="bg-primary-100/50 border border-primary-300/20 rounded-lg p-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary-900">Free Plan</p>
              <p className="text-xs text-primary-500/70">
                {applicationsRemaining} application{applicationsRemaining !== 1 ? "s" : ""} remaining
              </p>
            </div>
            <button
              onClick={() => router.push("/pricing")}
              className="text-xs font-medium text-accent-500 hover:text-accent-500/80 transition-colors"
            >
              Upgrade for unlimited →
            </button>
          </div>
        )}

        {/* Step content */}
        <Card padding="lg">
          {step === 1 && (
            <>
              <ListingSelector
                listings={listings}
                selected={selectedIds}
                onSelectionChange={setSelectedIds}
                maxSelections={maxBatch}
                applicationsRemaining={applicationsRemaining}
              />
              <div className="mt-6 flex justify-end">
                <Button
                  data-demo="generate-btn"
                  disabled={selectedIds.length === 0}
                  onClick={startGeneration}
                  size="lg"
                >
                  Generate {selectedIds.length > 0 ? `${selectedIds.length} Application${selectedIds.length !== 1 ? "s" : ""}` : "Applications"}
                </Button>
              </div>
            </>
          )}

          {step === 2 && (
            <GenerationProgress items={generationItems} currentIndex={currentGenIndex} />
          )}

          {step === 3 && (
            <ApplicationReview
              applications={generatedApps}
              onUpdateText={handleUpdateText}
              onRegenerate={handleRegenerate}
              onSaveAll={handleSaveAll}
              onSendAll={handleSendAll}
              saving={saving}
            />
          )}
        </Card>
        </div>
      </div>
    </FadeIn>
  );
}
