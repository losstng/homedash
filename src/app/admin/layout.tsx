"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { USE_MOCK_DATA } from "@/config/app";
import Navbar from "@/components/layout/Navbar";
import AdminSidebar from "@/components/layout/AdminSidebar";
import MobileBottomNav from "@/components/layout/MobileBottomNav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }

    // Role guard: skip in mock mode, enforce in production
    if (!loading && user && !USE_MOCK_DATA) {
      const role = profile?.role;
      if (role !== "admin" && role !== "super_admin") {
        router.push("/dashboard");
      }
    }
  }, [user, profile, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-gray">
        <div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  // In production mode, block rendering if not admin
  if (!USE_MOCK_DATA) {
    const role = profile?.role;
    if (role !== "admin" && role !== "super_admin") {
      return null;
    }
  }

  return (
    <div className="min-h-screen bg-surface-gray">
      <Navbar onMenuToggle={() => setMobileMenuOpen((v) => !v)} />
      <div className="flex">
        <AdminSidebar
          className="hidden md:block sticky top-14 h-[calc(100vh-3.5rem)] relative"
          mobileOpen={mobileMenuOpen}
          onMobileClose={() => setMobileMenuOpen(false)}
        />
        <main className="flex-1 p-6 lg:p-8 max-w-7xl pb-20 md:pb-8">{children}</main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
