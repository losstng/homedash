"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDemo } from "./DemoProvider";
import { DEMO_STEPS, TOTAL_STEPS } from "@/lib/demo-steps";
import { scaleInVariants, gentle } from "@/lib/motion-variants";

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const PAD = 12;

export default function DemoOverlay() {
  const { showOverlay, step, nextStep, exploreFree, restartDemo, exitDemo, totalSteps } = useDemo();
  const [targetRect, setTargetRect] = useState<Rect | null>(null);
  const currentStep = DEMO_STEPS[step];

  const measureTarget = useCallback(() => {
    if (!currentStep?.spotlightSelector) {
      setTargetRect(null);
      return;
    }
    const el = document.querySelector(currentStep.spotlightSelector);
    if (el) {
      const r = el.getBoundingClientRect();
      setTargetRect({ top: r.top, left: r.left, width: r.width, height: r.height });
    } else {
      setTargetRect(null);
    }
  }, [currentStep]);

  // Poll for the target element (handles route transitions + animation settling)
  useEffect(() => {
    if (!showOverlay) return;

    // Reset immediately so tooltip doesn't flash at previous step's position
    setTargetRect(null);

    let cancelled = false;
    let pollTimer: ReturnType<typeof setTimeout>;
    let lastRect: Rect | null = null;
    let stableCount = 0;
    let settled = false;

    const measure = (el: Element): Rect => {
      const r = el.getBoundingClientRect();
      return { top: r.top, left: r.left, width: r.width, height: r.height };
    };

    const isStable = (a: Rect, b: Rect) =>
      Math.abs(a.top - b.top) < 2 &&
      Math.abs(a.left - b.left) < 2 &&
      Math.abs(a.width - b.width) < 2;

    const pollForTarget = () => {
      if (cancelled) return;

      if (!currentStep?.spotlightSelector) {
        setTargetRect(null);
        return;
      }

      const el = document.querySelector(currentStep.spotlightSelector);
      if (!el) {
        // Element not found yet — retry
        stableCount = 0;
        lastRect = null;
        pollTimer = setTimeout(pollForTarget, 50);
        return;
      }

      const rect = measure(el);

      // Check if position has stabilized (animations finished)
      if (lastRect && isStable(lastRect, rect)) {
        stableCount++;
      } else {
        stableCount = 0;
      }
      lastRect = rect;

      // Need 4 consecutive stable readings (~200ms of stability)
      if (stableCount >= 4) {
        setTargetRect(rect);
        settled = true;
        return;
      }

      // Still settling (FadeIn / page transition in progress) — keep measuring
      setTargetRect(rect); // Show approximate position while settling
      pollTimer = setTimeout(pollForTarget, 50);
    };

    // Start after a frame to let React render
    pollTimer = setTimeout(pollForTarget, 16);

    window.addEventListener("scroll", measureTarget, true);
    window.addEventListener("resize", measureTarget);
    return () => {
      cancelled = true;
      clearTimeout(pollTimer);
      window.removeEventListener("scroll", measureTarget, true);
      window.removeEventListener("resize", measureTarget);
    };
  }, [showOverlay, step, measureTarget, currentStep]);

  if (!showOverlay || !currentStep) return null;

  const isFinale = step === TOTAL_STEPS;

  // Spotlight cutout bounds (clamped to viewport)
  const cutout = targetRect
    ? {
        top: Math.max(0, targetRect.top - PAD),
        left: Math.max(0, targetRect.left - PAD),
        bottom: targetRect.top + targetRect.height + PAD,
        right: targetRect.left + targetRect.width + PAD,
        width: targetRect.width + PAD * 2,
        height: targetRect.height + PAD * 2,
      }
    : null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none">
      {/* Visual overlay with SVG mask — purely visual, no click blocking */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <mask id="spotlight-mask">
            <rect width="100%" height="100%" fill="white" />
            {cutout && (
              <rect
                x={cutout.left}
                y={cutout.top}
                width={cutout.width}
                height={cutout.height}
                rx={12}
                fill="black"
                style={{ transition: "all 0.3s ease" }}
              />
            )}
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="rgba(0,0,0,0.55)"
          mask="url(#spotlight-mask)"
        />
        {/* Spotlight border glow */}
        {cutout && (
          <rect
            x={cutout.left}
            y={cutout.top}
            width={cutout.width}
            height={cutout.height}
            rx={12}
            fill="none"
            stroke="rgba(58,143,214,0.4)"
            strokeWidth={2}
            style={{ transition: "all 0.3s ease" }}
          />
        )}
      </svg>

      {/* Click-blocking regions: 4 divs around spotlight to block clicks in dark areas.
          The spotlight gap has NO element → clicks pass through to page elements. */}
      {cutout ? (
        <>
          {/* Top */}
          <div
            className="absolute left-0 right-0 top-0 pointer-events-auto"
            style={{ height: Math.max(0, cutout.top) }}
          />
          {/* Bottom */}
          <div
            className="absolute left-0 right-0 bottom-0 pointer-events-auto"
            style={{ top: cutout.bottom }}
          />
          {/* Left */}
          <div
            className="absolute left-0 pointer-events-auto"
            style={{ top: cutout.top, width: Math.max(0, cutout.left), height: cutout.height }}
          />
          {/* Right */}
          <div
            className="absolute right-0 pointer-events-auto"
            style={{ top: cutout.top, left: cutout.right, height: cutout.height }}
          />
        </>
      ) : (
        /* No target — block all clicks */
        <div className="absolute inset-0 pointer-events-auto" />
      )}

      {/* Tooltip — wrapper div handles positioning, motion.div handles animation */}
      <AnimatePresence mode="wait">
        {!isFinale && targetRect && (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute"
            style={getTooltipStyle(targetRect, currentStep.tooltipPosition)}
          >
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200/60 p-5 max-w-sm">
              {/* Step indicator */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-accent-500 bg-accent-500/10 px-2 py-0.5 rounded-full">
                  Step {step} of {totalSteps - 1}
                </span>
              </div>
              <h3 className="text-base font-bold text-primary-900">{currentStep.title}</h3>
              <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">{currentStep.description}</p>

              <div className="flex items-center justify-between mt-4">
                {/* Dots */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalSteps - 1 }, (_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i + 1 === step ? "w-4 bg-accent-500" : i + 1 < step ? "w-1.5 bg-accent-500/40" : "w-1.5 bg-gray-200"
                      }`}
                    />
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={exitDemo}
                    className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    Skip
                  </button>
                  <button
                    onClick={nextStep}
                    className="text-sm font-semibold text-white bg-accent-500 hover:bg-accent-500/90 px-4 py-1.5 rounded-lg transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Finale modal */}
      <AnimatePresence>
        {isFinale && (
          <div className="pointer-events-auto fixed inset-0 flex items-center justify-center z-[10000]">
            <motion.div
              variants={scaleInVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={gentle}
              className="bg-white rounded-2xl shadow-2xl border border-gray-200/60 p-8 max-w-md text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent-500/10 flex items-center justify-center mx-auto mb-5">
                <svg className="w-7 h-7 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-primary-900">That&apos;s HomeDash</h2>
              <p className="text-gray-500 mt-3 leading-relaxed">
                AI-powered apartment hunting for expats in Germany.
                Browse listings, generate applications, and find your perfect match.
              </p>
              <div className="flex flex-col gap-2.5 mt-6">
                <button
                  onClick={exploreFree}
                  className="w-full py-2.5 px-4 bg-accent-500 hover:bg-accent-500/90 text-white font-semibold rounded-xl transition-colors"
                >
                  Explore Freely
                </button>
                <button
                  onClick={restartDemo}
                  className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors"
                >
                  Restart Demo
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function getTooltipStyle(
  rect: Rect,
  position?: "top" | "bottom" | "left" | "right"
): React.CSSProperties {
  const gap = 16;
  const pos = position || "bottom";
  const tooltipW = 380;
  const vw = typeof window !== "undefined" ? window.innerWidth : 1024;

  // Center tooltip on target's horizontal midpoint, clamped to viewport edges
  const centerX = rect.left + rect.width / 2;
  const clampedLeft = Math.max(16, Math.min(centerX - tooltipW / 2, vw - tooltipW - 16));

  const base: React.CSSProperties = { maxWidth: `min(${tooltipW}px, calc(100vw - 32px))` };

  switch (pos) {
    case "bottom":
      return { ...base, top: rect.top + rect.height + PAD + gap, left: clampedLeft };
    case "top":
      return { ...base, bottom: window.innerHeight - rect.top + PAD + gap, left: clampedLeft };
    case "right":
      return { ...base, top: Math.max(16, rect.top), left: rect.left + rect.width + PAD + gap };
    case "left":
      return { ...base, top: Math.max(16, rect.top), right: vw - rect.left + PAD + gap };
    default:
      return { ...base, top: rect.top + rect.height + PAD + gap, left: clampedLeft };
  }
}
