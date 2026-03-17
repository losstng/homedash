"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ADMIN_NAV_ITEMS } from "@/config/navigation";
import NavIcon from "@/components/layout/NavIcon";

interface AdminSidebarProps {
  className?: string;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

function AdminSidebarContent() {
  const pathname = usePathname();

  // Group items by their group field, preserving order
  const groups: { name: string; items: typeof ADMIN_NAV_ITEMS }[] = [];
  const seen = new Set<string>();

  for (const item of ADMIN_NAV_ITEMS) {
    if (!seen.has(item.group)) {
      seen.add(item.group);
      groups.push({ name: item.group, items: [] });
    }
    groups.find((g) => g.name === item.group)!.items.push(item);
  }

  return (
    <>
      {/* Logo header with Admin badge */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src="/logo-icon.png" alt="HomeDash" width={24} height={24} className="w-6 h-6" />
          <span className="text-sm font-bold text-primary-900">HomeDash</span>
        </div>
        <span className="bg-danger/10 text-danger text-xs font-bold px-2 py-1 rounded">
          Admin
        </span>
      </div>

      {/* Grouped navigation */}
      <nav className="flex-1 px-2 pb-4 overflow-y-auto">
        {groups.map((group) => (
          <div key={group.name}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 px-3 pt-4 pb-1">
              {group.name}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary-100 text-primary-900"
                        : "text-gray-600 hover:bg-gray-50 hover:text-primary-900"
                    )}
                  >
                    <NavIcon
                      icon={item.icon}
                      className={isActive ? "text-primary-500" : "text-gray-400"}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom section: Back to App + Admin Panel badge */}
      <div className="border-t border-gray-200 p-4 space-y-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary-900 transition-colors"
        >
          <NavIcon icon="arrow-left" className="text-gray-400 w-4 h-4" />
          Back to App
        </Link>
        <div className="bg-primary-100 rounded-lg p-3">
          <p className="text-xs font-medium text-primary-700">Admin Panel</p>
          <p className="text-sm font-bold text-primary-900 mt-0.5">HomeDash</p>
        </div>
      </div>
    </>
  );
}

export default function AdminSidebar({ className, mobileOpen, onMobileClose }: AdminSidebarProps) {
  return (
    <>
      {/* Desktop sidebar — unchanged behavior */}
      <aside className={cn("w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)] flex flex-col", className)}>
        <AdminSidebarContent />
      </aside>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          {/* Drawer panel */}
          <aside className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-50 overflow-y-auto flex flex-col">
            {/* Close button */}
            <div className="flex items-center justify-between px-4 h-16 border-b border-gray-200">
              <span className="text-lg font-bold text-primary-900">Admin Menu</span>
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
            <AdminSidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}
