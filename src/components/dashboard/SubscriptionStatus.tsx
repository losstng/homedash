"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { TIER_DISPLAY, getUpgradePrice } from "@/config/subscription";

export default function SubscriptionStatus() {
  const { profile } = useAuth();
  const tier = profile?.subscription_tier || "free";
  const config = TIER_DISPLAY[tier];

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-primary-900">Subscription</h2>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${config.color}`}>
          {config.label}
        </span>
      </div>

      <ul className="space-y-2 mb-4">
        {config.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 text-success flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      {tier === "free" && (
        <div className="pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-3">
            Unlock unlimited applications and batch apply
          </p>
          <Link href="/pricing">
            <Button variant="primary" size="sm" className="w-full">
              Upgrade — from {getUpgradePrice()}
            </Button>
          </Link>
        </div>
      )}

      {tier !== "free" && (
        <div className="pt-3 border-t border-gray-100">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Expires</span>
            <span className="font-medium text-primary-900">Mar 14, 2026</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
            <div className="h-1.5 rounded-full bg-accent-500" style={{ width: "60%" }} />
          </div>
        </div>
      )}
    </Card>
  );
}
