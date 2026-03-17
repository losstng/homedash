"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface LandingNavbarProps {
  showDemoButton?: boolean;
  className?: string;
}

export default function LandingNavbar({ showDemoButton = false, className }: LandingNavbarProps) {
  const router = useRouter();

  return (
    <nav className={cn("flex items-center justify-between py-6", className)}>
      <span className="text-2xl font-bold text-white tracking-tight">HomeDash</span>
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          className="text-white hover:bg-primary-700"
          onClick={() => router.push("/login")}
        >
          Sign in
        </Button>
        {showDemoButton ? (
          <Button variant="secondary" onClick={() => router.push("/demo")}>
            Try Demo
          </Button>
        ) : (
          <Button variant="secondary" onClick={() => router.push("/signup")}>
            Get started
          </Button>
        )}
      </div>
    </nav>
  );
}
