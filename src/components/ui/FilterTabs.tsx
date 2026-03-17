"use client";

import { cn } from "@/lib/utils";

interface FilterTabsProps<T extends string> {
  tabs: { label: string; value: T }[];
  active: T;
  onChange: (value: T) => void;
  className?: string;
}

export default function FilterTabs<T extends string>({
  tabs,
  active,
  onChange,
  className,
}: FilterTabsProps<T>) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {tabs.map((tab) => {
        const isActive = active === tab.value;
        return (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
              isActive
                ? "bg-primary-500 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
