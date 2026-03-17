"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useDemo } from "@/components/demo/DemoProvider";
import LandingNavbar from "@/components/layout/LandingNavbar";
import FadeIn from "@/components/motion/FadeIn";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";
import { scaleInVariants, gentle } from "@/lib/motion-variants";

const FEATURE_PILLS = ["100+ Listings", "AI Applications", "Smart Matching", "Scam Detection", "Map View"];

export default function DemoPage() {
  const { startDemo } = useDemo();

  return (
    <main className="min-h-screen bg-primary-900 relative overflow-hidden flex flex-col">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Nav */}
      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <LandingNavbar showDemoButton={false} />
      </div>

      {/* Hero */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-4 pb-20">
        {/* Logo — same style as navbar: icon + text */}
        <FadeIn delay={0}>
          <motion.div
            variants={scaleInVariants}
            initial="initial"
            animate="animate"
            transition={gentle}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <Image src="/logo.svg" alt="" width={48} height={48} className="w-10 h-10 md:w-12 md:h-12" />
            <span className="text-3xl md:text-4xl font-bold text-white tracking-tight">HomeDash</span>
          </motion.div>
        </FadeIn>

        {/* Badge pill */}
        <FadeIn delay={0.1}>
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20">
            <span className="text-xs font-medium text-accent-300">60-second interactive walkthrough</span>
          </div>
        </FadeIn>

        {/* Heading */}
        <FadeIn delay={0.2}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-center leading-tight tracking-tight max-w-3xl">
            Find your home in Germany
            <br />
            <span className="text-accent-500">powered by AI</span>
          </h1>
        </FadeIn>

        {/* Description */}
        <FadeIn delay={0.3}>
          <p className="mt-6 text-lg text-primary-300 max-w-xl mx-auto text-center leading-relaxed">
            See how HomeDash helps expats find apartments, generate applications,
            and match with landlords — all with AI.
          </p>
        </FadeIn>

        {/* Button */}
        <FadeIn delay={0.4}>
          <button
            onClick={startDemo}
            className="mt-10 group relative inline-flex items-center gap-3 px-8 py-4 bg-accent-500 hover:bg-accent-500/90 text-white font-bold text-lg rounded-2xl shadow-lg shadow-accent-500/25 transition-all duration-300 hover:shadow-accent-500/40 hover:scale-[1.02]"
          >
            Start Demo
            <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
          <p className="mt-4 text-xs text-primary-500 text-center">No sign-up required &middot; All mock data</p>
        </FadeIn>

        {/* Feature pills */}
        <div className="mt-12">
          <AnimatedList delay={0.3} className="flex flex-wrap items-center justify-center gap-3">
            {FEATURE_PILLS.map((f) => (
              <AnimatedItem key={f}>
                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary-300">
                  {f}
                </span>
              </AnimatedItem>
            ))}
          </AnimatedList>
        </div>
      </div>
    </main>
  );
}
