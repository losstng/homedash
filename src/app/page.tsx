"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";
import Button from "@/components/ui/Button";
import Link from "next/link";
import LandingNavbar from "@/components/layout/LandingNavbar";
import FadeIn from "@/components/motion/FadeIn";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";

const FEATURES = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "Smart Matching",
    description: "AI matches listings to your preferences, budget, and location — ranked by relevance.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    title: "AI Applications",
    description: "Generate professional German-language rental applications with one click.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Scam Detection",
    description: "Every listing is scored for legitimacy so you never waste time on fake offers.",
  },
];

const SOCIAL_PROOF = [
  { stat: "40+ hours saved", description: "Average time saved per user finding the right apartment" },
  { stat: "20 listings, one click", description: "Bulk apply to your top matches instantly" },
  { stat: "Zero scams", description: "Every listing verified with AI-powered legitimacy scoring" },
];

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  if (loading || user) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-surface-gray">
        <div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-primary-900 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Nav */}
        <LandingNavbar />

        {/* Hero */}
        <div className="pt-24 pb-20 text-center">
          <FadeIn delay={0}>
            <div className="flex justify-center mb-8">
              <Image src="/logo.svg" alt="HomeDash" width={100} height={100} className="w-24 h-24 md:w-28 md:h-28" />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20">
              <span className="text-xs font-medium text-accent-300">AI-powered rental search in Berlin, Hamburg, and Munich</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight tracking-tight">
              Find your home in Germany
              <br />
              <span className="text-accent-500">powered by AI</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="mt-6 text-lg text-primary-300 max-w-2xl mx-auto leading-relaxed">
              HomeDash aggregates rental listings, generates personalized
              German-language applications, and matches you with the best apartments
              in Berlin, Hamburg, and Munich.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button size="lg" onClick={() => router.push("/signup")}>
                Start searching free
              </Button>
              <Button variant="outline" size="lg" className="border-primary-300 text-white hover:bg-primary-700" onClick={() => router.push("/demo")}>
                Try Demo
              </Button>
            </div>
            <p className="mt-6 text-xs text-primary-500">No credit card required &middot; 3 free AI applications</p>
          </FadeIn>
        </div>

        {/* Feature highlights */}
        <div className="pb-24">
          <AnimatedList delay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <AnimatedItem key={feature.title}>
                <div className="bg-primary-700/50 backdrop-blur-sm border border-primary-500/20 rounded-card p-6 hover:bg-primary-700/70 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-300 mb-4 group-hover:bg-accent-500/20 transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm text-primary-300 leading-relaxed">{feature.description}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedList>
        </div>

        {/* Social Proof */}
        <div className="pb-24">
          <AnimatedList delay={0.15} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOCIAL_PROOF.map((item) => (
              <AnimatedItem key={item.stat}>
                <div className="bg-white/5 backdrop-blur-sm border border-primary-500/10 rounded-card p-6 text-center">
                  <p className="text-2xl font-bold text-white">{item.stat}</p>
                  <p className="mt-2 text-sm text-primary-300 leading-relaxed">{item.description}</p>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedList>
        </div>

        {/* Footer */}
        <footer className="border-t border-primary-700/50 py-8">
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-6">
              <Link href="/pricing" className="text-sm text-primary-500 hover:text-primary-300 transition-colors">Pricing</Link>
              <Link href="#" className="text-sm text-primary-500 hover:text-primary-300 transition-colors">Privacy Policy</Link>
              <Link href="#" className="text-sm text-primary-500 hover:text-primary-300 transition-colors">Terms of Service</Link>
              <Link href="#" className="text-sm text-primary-500 hover:text-primary-300 transition-colors">Contact</Link>
            </div>
            <p className="text-xs text-primary-500">&copy; 2026 HomeDash</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
