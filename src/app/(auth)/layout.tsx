"use client";

import Link from "next/link";
import PageTransition from "@/components/motion/PageTransition";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface-gray relative">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#2B4FA308_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative w-full max-w-md px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <span className="text-2xl font-bold text-primary-900 tracking-tight">HomeDash</span>
        </Link>
        <PageTransition>{children}</PageTransition>
      </div>
    </div>
  );
}
