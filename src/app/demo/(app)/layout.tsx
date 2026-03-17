"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import PageTransition from "@/components/motion/PageTransition";

export default function DemoAppLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface-gray">
      <Navbar onMenuToggle={() => setMobileMenuOpen((v) => !v)} />
      <div className="flex">
        <Sidebar
          className="hidden md:block sticky top-14 h-[calc(100vh-3.5rem)]"
          mobileOpen={mobileMenuOpen}
          onMobileClose={() => setMobileMenuOpen(false)}
        />
        <main className="flex-1 min-w-0 p-6 lg:p-8 max-w-screen-2xl pb-20 md:pb-8">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
