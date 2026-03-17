"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import Link from "next/link";

export default function LoginPage() {
  const { signInWithGoogle, sendMagicLink, user } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  if (user) {
    return null;
  }

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      setError("");
      await signInWithGoogle();
      router.push("/dashboard");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to sign in with Google");
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      setLoading(true);
      setError("");
      await sendMagicLink(email);
      setMagicLinkSent(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send magic link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card padding="lg">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <Image src="/logo.png" alt="HomeDash" width={64} height={64} className="w-16 h-16" />
        </div>
        <h1 className="text-2xl font-bold text-primary-900">Welcome to HomeDash</h1>
        <p className="mt-2 text-sm text-gray-500">Sign in to find your next home in Germany</p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 text-danger text-sm">
          <p>{error}</p>
          <p className="mt-1 text-xs text-gray-600">Having trouble? Try refreshing the page or using a different sign-in method.</p>
        </div>
      )}

      {magicLinkSent ? (
        <div className="text-center py-6">
          <div className="text-4xl mb-4">&#9993;</div>
          <h2 className="text-lg font-semibold text-primary-900">Check your email</h2>
          <p className="mt-2 text-sm text-gray-500">
            We sent a sign-in link to <strong>{email}</strong>
          </p>
          <p className="mt-3 text-xs text-gray-400">
            Didn&apos;t get the email? Check your spam folder or try again.
          </p>
          <Button
            variant="ghost"
            className="mt-4"
            onClick={() => setMagicLinkSent(false)}
          >
            Use a different method
          </Button>
        </div>
      ) : (
        <>
          <Button
            variant="outline"
            size="lg"
            className="w-full mb-4"
            onClick={handleGoogleSignIn}
            isLoading={loading}
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-4 text-gray-400">or sign in with email</span>
            </div>
          </div>

          <form onSubmit={handleMagicLink} className="space-y-4">
            <Input
              id="email"
              type="email"
              label="Email address"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" size="lg" className="w-full" isLoading={loading}>
              Send magic link
            </Button>
          </form>

          <p className="mt-4 text-xs text-gray-500 text-center">
            By continuing, you agree to our{" "}
            <Link href="#" className="text-primary-500 hover:text-primary-700">Terms of Service</Link>
            {" "}and{" "}
            <Link href="#" className="text-primary-500 hover:text-primary-700">Privacy Policy</Link>.
          </p>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-primary-500 hover:text-primary-700 font-medium">
              Sign up
            </Link>
          </p>

          <div className="mt-4 pt-4 border-t border-gray-100 text-center">
            <Link
              href="/demo"
              className="text-sm text-accent-500 hover:text-accent-500/80 font-medium transition-colors"
            >
              Or try the interactive demo &rarr;
            </Link>
          </div>
        </>
      )}
    </Card>
  );
}
