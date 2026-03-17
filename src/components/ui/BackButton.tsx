"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  label?: string;
  href?: string;
  className?: string;
}

export default function BackButton({ label = "Back", href, className }: BackButtonProps) {
  const router = useRouter();

  const content = (
    <>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
      {label}
    </>
  );

  const baseClassName = cn(
    "text-sm text-primary-500 hover:text-primary-700 flex items-center gap-1 transition-colors",
    className
  );

  if (href) {
    return (
      <Link href={href} className={baseClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={() => router.back()} className={baseClassName} aria-label={label}>
      {content}
    </button>
  );
}
