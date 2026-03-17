"use client";

import { Suspense } from "react";
import GenerateApplicationPage from "@/app/applications/generate/page";

export default function DemoGenerateApplication() {
  return (
    <Suspense>
      <GenerateApplicationPage />
    </Suspense>
  );
}
