"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useDemo } from "@/components/demo/DemoProvider";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import PageTransition from "@/components/motion/PageTransition";

interface AuthenticatedLayoutProps {
  children: React.ReactNode;
  maxWidth?: string;
}

export function AuthenticatedLayout({
  children,
  maxWidth = "max-w-screen-2xl"
}: AuthenticatedLayoutProps) {
  const { user, loading } = useAuth();
  const { active: demoActive } = useDemo();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (demoActive) return;
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router, demoActive]);

  if (!demoActive && (loading || !user)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-gray">
        <div
          className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full"
          aria-label="Loading"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-gray">
      <Navbar onMenuToggle={() => setMobileMenuOpen((v) => !v)} />
      <div className="flex">
        <Sidebar
          className="hidden md:block sticky top-14 h-[calc(100vh-3.5rem)]"
          mobileOpen={mobileMenuOpen}
          onMobileClose={() => setMobileMenuOpen(false)}
        />
        <main className={`flex-1 min-w-0 p-6 lg:p-8 ${maxWidth} pb-20 md:pb-8`}>
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
