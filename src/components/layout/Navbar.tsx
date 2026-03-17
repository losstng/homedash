"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useDemo } from "@/components/demo/DemoProvider";
import NotificationBell from "@/components/layout/NotificationBell";
import NavIcon from "@/components/layout/NavIcon";
import { NAV_ITEMS, APP_NAME } from "@/config/navigation";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onMenuToggle?: () => void;
}

export default function Navbar({ onMenuToggle }: NavbarProps) {
  const { user, profile, signOut } = useAuth();
  const { active: demoActive, exitDemo } = useDemo();
  const pathname = usePathname();
  const isDemo = pathname.startsWith("/demo");
  const prefix = isDemo ? "/demo" : "";
  const effectivePath = isDemo ? pathname.slice(5) || "/" : pathname;
  const navbarItems = NAV_ITEMS.filter((item) => item.showInNavbar);

  const handleSignOut = demoActive ? exitDemo : signOut;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-primary-900 via-primary-900 to-primary-900/95 backdrop-blur-md border-b border-white/[0.06] text-white shadow-lg shadow-primary-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            {/* Hamburger — mobile only */}
            {onMenuToggle && (
              <button
                onClick={onMenuToggle}
                className="md:hidden p-2 -ml-2 rounded-lg text-primary-300 hover:text-white hover:bg-white/10 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-900"
                aria-label="Open menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              </button>
            )}

            <Link href={prefix + "/dashboard"} className="flex items-center gap-2.5 group">
              <div className="relative">
                <Image src="/logo-icon.png" alt="HomeDash" width={28} height={28} className="w-7 h-7 relative z-10" />
                <div className="absolute inset-0 bg-accent-500/25 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </div>
              <span className="text-base font-bold tracking-tight">{APP_NAME}</span>
            </Link>
          </div>

          {user && (
            <div className="flex items-center gap-1">
              <div className="hidden md:flex items-center gap-0.5 bg-white/[0.06] rounded-xl p-1">
                {navbarItems.map((item) => {
                  const isActive = effectivePath === item.href || (item.href !== "/dashboard" && effectivePath.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={prefix + item.href}
                      className={cn(
                        "flex items-center gap-2 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200",
                        isActive
                          ? "bg-white/[0.12] text-white shadow-sm"
                          : "text-primary-300 hover:text-white hover:bg-white/[0.06]"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <NavIcon icon={item.icon} className={cn("w-3.5 h-3.5", isActive ? "text-accent-300" : "text-primary-300")} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center gap-0.5 ml-2">
                <NotificationBell />
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl hover:bg-white/[0.08] transition-all duration-200 group"
                  title={demoActive ? "Exit demo" : "Sign out"}
                >
                  <div className="w-7 h-7 rounded-full bg-accent-500/20 border-2 border-white/20 flex items-center justify-center text-[11px] font-semibold text-accent-300 flex-shrink-0 group-hover:border-accent-300/40 transition-colors">
                    {(profile?.name || "U").charAt(0).toUpperCase()}
                  </div>
                  <span className="text-[13px] text-primary-300 group-hover:text-white hidden sm:block max-w-[100px] truncate transition-colors">
                    {profile?.name || user?.email}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
