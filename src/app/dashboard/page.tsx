"use client";

import { useAuth } from "@/hooks/useAuth";
import QuickStats from "@/components/dashboard/QuickStats";
import ActiveApplicationsWidget from "@/components/dashboard/ActiveApplicationsWidget";
import SavedListingsWidget from "@/components/dashboard/SavedListingsWidget";
import NewMatchesWidget from "@/components/dashboard/NewMatchesWidget";
import ProfileCompleteness from "@/components/ui/ProfileCompleteness";
import SubscriptionStatus from "@/components/dashboard/SubscriptionStatus";
import PageHeader from "@/components/ui/PageHeader";
import FadeIn from "@/components/motion/FadeIn";
import AnimatedList, { AnimatedItem } from "@/components/motion/AnimatedList";

export default function DashboardPage() {
  const { profile } = useAuth();

  return (
    <FadeIn>
      <div className="space-y-6">
        {/* Header */}
        <PageHeader
          title={`Welcome${profile?.name ? `, ${profile.name}` : ""}`}
          subtitle="Here's your rental search overview"
        />

        {/* Quick Stats Row */}
        <QuickStats />

        {/* Main Content Grid */}
        <AnimatedList delay={0.2}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left column — 2/3 width */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatedItem>
                <ActiveApplicationsWidget />
              </AnimatedItem>
              <AnimatedItem>
                <NewMatchesWidget />
              </AnimatedItem>
            </div>

            {/* Right column — 1/3 width */}
            <div className="space-y-6">
              <AnimatedItem>
                <ProfileCompleteness />
              </AnimatedItem>
              <AnimatedItem>
                <SubscriptionStatus />
              </AnimatedItem>
              <AnimatedItem>
                <SavedListingsWidget />
              </AnimatedItem>

              {/* Get Started CTA */}
              <AnimatedItem>
                <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-card p-6 text-white">
                  <h3 className="text-lg font-semibold mb-2">Ready to find your next home?</h3>
                  <p className="text-sm text-primary-100 mb-4">
                    Browse thousands of verified listings across Germany
                  </p>
                  <a
                    href="/listings"
                    className="inline-flex items-center gap-2 bg-white text-primary-900 px-4 py-2 rounded-lg font-medium text-sm hover:bg-primary-50 transition-colors"
                  >
                    Browse Listings
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </AnimatedItem>
            </div>
          </div>
        </AnimatedList>
      </div>
    </FadeIn>
  );
}
