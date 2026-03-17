"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import NavIcon from "@/components/layout/NavIcon";
import { useState, useEffect } from "react";
import { generateMockNotifications } from "@/mocks/notifications";

const MOBILE_TABS = [
  { href: "/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/listings", label: "Listings", icon: "search" },
  { href: "/applications", label: "Applications", icon: "file" },
  { href: "/notifications", label: "Alerts", icon: "bell" },
  { href: "/profile", label: "Profile", icon: "user" },
] as const;

export default function MobileBottomNav() {
  const pathname = usePathname();
  const isDemo = pathname.startsWith("/demo");
  const prefix = isDemo ? "/demo" : "";
  const effectivePath = isDemo ? pathname.slice(5) || "/" : pathname;
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Mock notification count — in production, this would come from a context/hook
    const notifications = generateMockNotifications();
    setUnreadCount(notifications.filter((n) => !n.is_read).length);
  }, []);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 md:hidden pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-16">
        {MOBILE_TABS.map((tab) => {
          const isActive =
            tab.href === "/dashboard"
              ? effectivePath === "/dashboard"
              : effectivePath.startsWith(tab.href);
          const showBadge = tab.href === "/notifications" && unreadCount > 0;

          return (
            <Link
              key={tab.href}
              href={prefix + tab.href}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full relative"
              aria-current={isActive ? "page" : undefined}
            >
              <div className="relative">
                <NavIcon
                  icon={tab.icon}
                  className={isActive ? "text-primary-500" : "text-gray-400"}
                />
                {showBadge && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-danger" />
                )}
              </div>
              <span
                className={`text-xs font-medium ${
                  isActive ? "text-primary-500" : "text-gray-400"
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
