"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Sanitize error message - don't expose raw error details
    try {
      if (error.message && error.message.length < 200) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Something unexpected happened. Please try refreshing the page.");
      }
    } catch {
      setErrorMessage("Something unexpected happened. Please try refreshing the page.");
    }
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-surface-gray">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="flex justify-center mb-4">
          <Image src="/logo.png" alt="HomeDash" width={48} height={48} className="w-12 h-12" />
        </div>
        <div className="w-16 h-16 mx-auto mb-4 bg-danger/10 rounded-full flex items-center justify-center">
          <p className="text-4xl font-bold text-danger">!</p>
        </div>
        <h1 className="mt-4 text-2xl font-bold text-primary-900">Something went wrong</h1>
        <p className="mt-2 text-gray-500 text-sm">
          {errorMessage || "Something unexpected happened. Please try refreshing the page."}
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={reset}
            className="px-6 py-2.5 bg-primary-900 text-white font-medium text-sm rounded-lg hover:bg-primary-700 transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="px-6 py-2.5 border border-gray-200 text-primary-900 font-medium text-sm rounded-lg hover:bg-gray-50 transition-colors"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
