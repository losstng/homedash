"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { TIERS } from "@/config/subscription";
import type { SubscriptionTier } from "@/types";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";
import FadeIn from "@/components/motion/FadeIn";

const tiers = TIERS;

export default function PricingPage() {
  const { profile } = useAuth();
  const currentTier = profile?.subscription_tier || "free";
  const [checkoutTier, setCheckoutTier] = useState<SubscriptionTier | null>(null);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleCheckout = async (tier: SubscriptionTier) => {
    setCheckoutTier(tier);
  };

  const handleConfirmCheckout = async () => {
    setProcessing(true);
    // Simulate Stripe checkout delay
    await new Promise((r) => setTimeout(r, 2000));
    setProcessing(false);
    setSuccess(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-primary-900">Choose Your Plan</h1>
        <p className="text-gray-500 mt-2 max-w-lg mx-auto">
          Unlock unlimited AI applications, batch apply, and priority features
          to find your apartment faster.
        </p>
      </div>

      {/* Tier cards */}
      <AnimatedList className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier) => {
          const isCurrent = tier.tier === currentTier;
          const isDowngrade =
            (currentTier === "premium" && tier.tier !== "premium") ||
            (currentTier === "standard" && tier.tier === "free");

          return (
            <AnimatedItem key={tier.tier}>
              <Card
                className={`relative flex flex-col transition-all duration-200 hover:-translate-y-1 ${
                  tier.highlighted
                    ? "border-2 border-accent-500 shadow-lg hover:shadow-glow"
                    : "border border-gray-200 hover:shadow-card-hover hover:border-gray-300"
                }`}
              >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className="flex-1">
                <h2 className="text-lg font-bold text-primary-900">{tier.name}</h2>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-primary-900">{tier.price}</span>
                  <span className="text-sm text-gray-500 ml-1">
                    /{tier.priceDetail}
                    {tier.tier === "standard" && " (one-time, 30 days)"}
                    {tier.tier === "premium" && " (one-time, 60 days)"}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">{tier.description}</p>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <svg
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          tier.highlighted ? "text-accent-500" : "text-success"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                {isCurrent ? (
                  <Button variant="outline" size="lg" className="w-full" disabled>
                    Current Plan
                  </Button>
                ) : isDowngrade ? (
                  <Button variant="ghost" size="lg" className="w-full" disabled>
                    Downgrade
                  </Button>
                ) : (
                  <Button
                    variant={tier.highlighted ? "secondary" : "primary"}
                    size="lg"
                    className="w-full"
                    onClick={() => handleCheckout(tier.tier)}
                  >
                    {tier.tier === "free" ? "Get Started" : `Upgrade to ${tier.name}`}
                  </Button>
                )}
              </div>
              </Card>
            </AnimatedItem>
          );
        })}
      </AnimatedList>

      {/* FAQ */}
      <FadeIn delay={0.4}>
        <Card>
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Can I cancel anytime?",
              a: "Yes, you can cancel your subscription at any time. You'll keep access until the end of your billing period.",
            },
            {
              q: "What payment methods do you accept?",
              a: "We accept all major credit cards via Stripe. Payment is secure and encrypted.",
            },
            {
              q: "Do unused applications roll over?",
              a: "Free tier applications do not roll over. Standard and Premium tiers have unlimited applications.",
            },
          ].map((item) => (
            <div key={item.q}>
              <h3 className="text-sm font-medium text-primary-900">{item.q}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{item.a}</p>
            </div>
          ))}
        </div>
        </Card>
      </FadeIn>

      {/* Checkout confirmation modal */}
      {checkoutTier && !success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <Card className="max-w-md w-full text-center py-8">
            <div className="w-16 h-16 mx-auto bg-accent-500/10 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-primary-900 mb-2">
              Upgrade to {tiers.find((t) => t.tier === checkoutTier)?.name}
            </h2>
            <p className="text-sm text-gray-500 mb-1">
              {tiers.find((t) => t.tier === checkoutTier)?.price}/{tiers.find((t) => t.tier === checkoutTier)?.priceDetail}
            </p>
            <p className="text-xs text-gray-400 mb-6">
              Secure payment via Stripe. Cancel anytime.
            </p>
            <div className="flex flex-col gap-2 max-w-xs mx-auto">
              <Button
                onClick={handleConfirmCheckout}
                disabled={processing}
              >
                {processing ? (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing payment...
                  </span>
                ) : (
                  "Confirm & Pay"
                )}
              </Button>
              <Button
                variant="ghost"
                onClick={() => setCheckoutTier(null)}
                disabled={processing}
              >
                Cancel
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Success modal */}
      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <Card className="max-w-sm w-full text-center">
            <div className="w-16 h-16 mx-auto bg-success/10 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-primary-900">Upgrade Successful!</h2>
            <p className="text-sm text-gray-500 mt-1">
              You now have access to {tiers.find((t) => t.tier === checkoutTier)?.name} features.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              (Mock — real Stripe webhook updates in backend phase)
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <Button
                className="w-full"
                onClick={() => {
                  window.location.href = "/listings";
                }}
              >
                Browse listings →
              </Button>
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => {
                  setCheckoutTier(null);
                  setSuccess(false);
                }}
              >
                Continue
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
