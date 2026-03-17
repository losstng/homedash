"use client";

import { createContext, useContext, useState, useCallback, useEffect, useRef, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { DEMO_STEPS, TOTAL_STEPS } from "@/lib/demo-steps";

const STORAGE_KEY = "homedash-demo";

interface DemoState {
  active: boolean;
  step: number;
  exploring: boolean;
}

interface DemoContextType {
  active: boolean;
  step: number;
  startDemo: () => void;
  nextStep: () => void;
  goToStep: (step: number) => void;
  exploreFree: () => void;
  restartDemo: () => void;
  exitDemo: () => void;
  showOverlay: boolean;
  totalSteps: number;
}

export const DemoContext = createContext<DemoContextType | null>(null);

function saveDemoState(s: DemoState) {
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {}
}

function clearDemoState() {
  try { sessionStorage.removeItem(STORAGE_KEY); } catch {}
}

function readSaved(): DemoState | null {
  try {
    if (typeof window === "undefined") return null;
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (typeof p.active === "boolean" && typeof p.step === "number") return p;
  } catch {}
  return null;
}

// Read once at module load (client-side only) so all useState calls share the same snapshot
let _initial: DemoState | null = null;
function getInitial(): DemoState {
  if (_initial === null) {
    _initial = readSaved() ?? { active: false, step: 0, exploring: false };
  }
  return _initial;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  // Synchronous init from sessionStorage — no useEffect race
  const [active, setActive] = useState(() => getInitial().active);
  const [step, setStep] = useState(() => getInitial().step);
  const [exploring, setExploring] = useState(() => getInitial().exploring);
  const shouldNavigate = useRef(false);

  // Persist on every state change
  useEffect(() => {
    if (active) {
      saveDemoState({ active, step, exploring });
    } else {
      clearDemoState();
    }
  }, [active, step, exploring]);

  // Navigate when step changes
  useEffect(() => {
    if (!shouldNavigate.current) return;
    shouldNavigate.current = false;
    const target = DEMO_STEPS[step];
    if (target?.route) {
      router.push(target.route);
    }
  }, [step, router]);

  const startDemo = useCallback(() => {
    // Save synchronously before navigation to survive hard reload
    saveDemoState({ active: true, step: 1, exploring: false });
    setActive(true);
    setExploring(false);
    shouldNavigate.current = true;
    setStep(1);
  }, []);

  const nextStep = useCallback(() => {
    shouldNavigate.current = true;
    setStep((prev) => {
      const next = Math.min(prev + 1, TOTAL_STEPS);
      saveDemoState({ active: true, step: next, exploring: false });
      return next;
    });
  }, []);

  const goToStep = useCallback((s: number) => {
    shouldNavigate.current = true;
    const clamped = Math.max(0, Math.min(s, TOTAL_STEPS));
    saveDemoState({ active: true, step: clamped, exploring: false });
    setStep(clamped);
  }, []);

  const exploreFree = useCallback(() => {
    setExploring(true);
  }, []);

  const restartDemo = useCallback(() => {
    saveDemoState({ active: true, step: 0, exploring: false });
    setExploring(false);
    setStep(0);
    router.push("/demo/");
  }, [router]);

  const exitDemo = useCallback(() => {
    clearDemoState();
    setActive(false);
    setExploring(false);
    setStep(0);
    router.push("/");
  }, [router]);

  return (
    <DemoContext.Provider
      value={{
        active,
        step,
        startDemo,
        nextStep,
        goToStep,
        exploreFree,
        restartDemo,
        exitDemo,
        showOverlay: active && !exploring && step >= 1 && step <= TOTAL_STEPS,
        totalSteps: TOTAL_STEPS,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo must be used within a DemoProvider");
  }
  return context;
}
