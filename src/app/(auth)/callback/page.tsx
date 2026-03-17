"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Card from "@/components/ui/Card";
import Link from "next/link";

export default function AuthCallbackPage() {
  const { completeMagicLink } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [timeoutReached, setTimeoutReached] = useState(false);

  useEffect(() => {
    const email = window.localStorage.getItem("emailForSignIn") || "";
    if (!email) {
      setError("No email found. Please try signing in again.");
      return;
    }

    const timeout = setTimeout(() => {
      setTimeoutReached(true);
    }, 10000);

    completeMagicLink(email)
      .then(() => {
        clearTimeout(timeout);
        router.push("/dashboard");
      })
      .catch((err) => {
        clearTimeout(timeout);
        setError(err instanceof Error ? err.message : "Failed to complete sign-in");
      });

    return () => clearTimeout(timeout);
  }, [completeMagicLink, router]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-gray">
        <Card padding="lg" className="max-w-md text-center">
          <p className="text-danger">{error}</p>
          <Link href="/login" className="mt-4 inline-block text-primary-500 hover:text-primary-700 font-medium">
            Go back to sign in
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-gray">
      <Card padding="lg" className="max-w-md text-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto" />
        <h2 className="mt-4 text-lg font-semibold text-primary-900">Verifying your email...</h2>
        <p className="mt-1 text-sm text-gray-500">This should only take a moment.</p>
        {timeoutReached && (
          <div className="mt-4 text-sm text-gray-500">
            <p>Taking longer than expected?</p>
            <Link href="/login" className="mt-2 inline-block text-primary-500 hover:text-primary-700 font-medium">
              Go back to sign in
            </Link>
          </div>
        )}
      </Card>
    </div>
  );
}
