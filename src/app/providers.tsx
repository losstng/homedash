"use client";

import { AuthProvider } from "@/hooks/useAuth";
import { DemoProvider } from "@/components/demo/DemoProvider";
import DemoOverlay from "@/components/demo/DemoOverlay";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <AuthProvider>
        {children}
        <DemoOverlay />
      </AuthProvider>
    </DemoProvider>
  );
}
