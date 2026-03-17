"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/config/navigation";
import { TIER_LIMITS, TIER_DISPLAY } from "@/config/subscription";
import NavIcon from "@/components/layout/NavIcon";
import { useAuth } from "@/hooks/useAuth";

const navItems = NAV_ITEMS;

interface SidebarProps {
  className?: string;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

function SidebarContent({ showHeader = false }: { showHeader?: boolean }) {
  const pathname = usePathname();
  const isDemo = pathname.startsWith("/demo");
  const prefix = isDemo ? "/demo" : "";
  const effectivePath = isDemo ? pathname.slice(5) || "/" : pathname;
  const { profile } = useAuth();
  const tier = (profile?.subscription_tier || "free") as "free" | "standard" | "premium";

  // Split nav items into main and secondary groups
  const mainItems = navItems.filter((item) =>
    ["Dashboard", "Listings", "Matches", "Saved", "Applications"].includes(item.label)
  );
  const secondaryItems = navItems.filter((item) =>
    ["Pricing", "Settings", "Profile"].includes(item.label)
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header — only in mobile drawer */}
      {showHeader && (
        <div className="px-4 pt-5 pb-3">
          <p className="text-xs font-semibold text-primary-300 uppercase tracking-wider">Menu</p>
        </div>
      )}

      {/* Nav links */}
      <nav className={cn("flex-1 px-3", showHeader ? "pt-1" : "pt-5")}>
        <div className="space-y-1">
          {mainItems.map((item) => {
            const isActive = effectivePath === item.href || (item.href !== "/dashboard" && effectivePath.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={prefix + item.href}
                className={cn(
                  "group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-accent-500/10 text-primary-900"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                )}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-accent-500 rounded-r-full" />
                )}
                <NavIcon
                  icon={item.icon}
                  className={cn(
                    "w-[18px] h-[18px] transition-colors flex-shrink-0",
                    isActive ? "text-accent-500" : "text-gray-400 group-hover:text-gray-500"
                  )}
                />
                {item.label}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-500" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Divider */}
        <div className="my-4 mx-3 border-t border-gray-100" />

        <div className="space-y-1">
          {secondaryItems.map((item) => {
            const isActive = effectivePath === item.href || (item.href !== "/dashboard" && effectivePath.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={prefix + item.href}
                className={cn(
                  "group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-accent-500/10 text-primary-900"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-accent-500 rounded-r-full" />
                )}
                <NavIcon
                  icon={item.icon}
                  className={cn(
                    "w-[18px] h-[18px] transition-colors flex-shrink-0",
                    isActive ? "text-accent-500" : "text-gray-400 group-hover:text-gray-500"
                  )}
                />
                {item.label}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-500" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Subscription badge — pinned to bottom */}
      <div className="mt-auto p-3">
        <div className={cn(
          "rounded-xl p-3.5 border transition-colors",
          tier === "premium"
            ? "bg-gradient-to-br from-accent-500/10 to-accent-500/5 border-accent-500/20"
            : tier === "standard"
            ? "bg-gradient-to-br from-primary-100 to-primary-100/30 border-primary-300/20"
            : "bg-gradient-to-br from-gray-50 to-gray-50/50 border-gray-200/60"
        )}>
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-gray-600">Current Plan</p>
            <span className={cn(
              "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
              tier === "premium" ? "bg-accent-500/15 text-accent-500"
                : tier === "standard" ? "bg-primary-500/15 text-primary-500"
                : "bg-gray-200/80 text-gray-500"
            )}>
              {TIER_DISPLAY[tier].label}
            </span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1.5">
            {tier === "free"
              ? `${TIER_LIMITS.free.maxApplications} applications included`
              : "Unlimited applications"}
          </p>
          {tier === "free" && (
            <Link
              href={prefix + "/pricing"}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-500 hover:text-accent-500/80 mt-2.5 transition-colors"
            >
              Upgrade plan
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ className, mobileOpen, onMobileClose }: SidebarProps) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className={cn("w-60 bg-white/80 backdrop-blur-sm border-r border-gray-200/60", className)}>
        <SidebarContent />
      </aside>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          {/* Drawer panel */}
          <aside className="fixed inset-y-0 left-0 w-72 bg-white shadow-xl z-50 overflow-y-auto animate-slide-in">
            {/* Close button */}
            <div className="flex items-center justify-between px-4 h-14 border-b border-gray-100">
              <span className="text-sm font-semibold text-gray-900">Navigation</span>
              <button
                onClick={onMobileClose}
                className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <SidebarContent showHeader={false} />
          </aside>
        </div>
      )}
    </>
  );
}
