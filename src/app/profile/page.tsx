"use client";

import { useAuth } from "@/hooks/useAuth";
import Card from "@/components/ui/Card";
import ProfileCompleteness from "@/components/ui/ProfileCompleteness";
import Link from "next/link";
import { TIER_LIMITS } from "@/config/subscription";
import Skeleton from "@/components/ui/Skeleton";
import UserAvatar from "@/components/ui/UserAvatar";
import FadeIn from "@/components/motion/FadeIn";

export default function ProfilePage() {
  const { user, profile } = useAuth();

  if (!profile) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-32" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
        <Skeleton className="h-48" />
      </div>
    );
  }

  return (
    <div data-demo="profile-form" className="space-y-6">
      {/* Profile header with avatar */}
      <FadeIn>
        <div data-demo="profile-header" className="flex items-center gap-4">
          <UserAvatar
            src={profile?.photoURL || user?.photoURL}
            name={profile?.name}
            className="w-16 h-16 border-2 border-primary-200 text-2xl font-bold text-primary-500"
          />
          <div>
            <h1 className="text-2xl font-bold text-primary-900">{profile?.name || "Profile"}</h1>
            <p className="text-sm text-gray-500">{profile?.email}</p>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="hover:shadow-card-hover transition-shadow duration-200">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Personal Info</h2>
          <dl className="space-y-3">
            <div>
              <dt className="text-xs font-medium text-gray-400 uppercase tracking-wider">Name</dt>
              <dd className="font-medium text-primary-900 mt-0.5">{profile?.name || "Not set"}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-gray-400 uppercase tracking-wider">Email</dt>
              <dd className="font-medium text-primary-900 mt-0.5">{profile?.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-gray-400 uppercase tracking-wider">Nationality</dt>
              <dd className="font-medium text-primary-900 mt-0.5">{profile?.nationality || "Not set"}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-gray-400 uppercase tracking-wider">Target City</dt>
              <dd className="font-medium text-primary-900 capitalize mt-0.5">{profile?.relocation_city || "Not set"}</dd>
            </div>
          </dl>
          <Link
            href="/onboarding"
            className="mt-4 inline-block text-sm text-primary-500 hover:text-primary-700 font-medium"
          >
            Edit preferences &rarr;
          </Link>
        </Card>

          <ProfileCompleteness />
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <Card className="hover:shadow-card-hover transition-shadow duration-200">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Search Preferences</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Budget Range</p>
            <p className="font-medium text-primary-900">
              {profile?.budget_min && profile?.budget_max
                ? `€${profile.budget_min} – €${profile.budget_max}/mo`
                : "Not set"}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Move-in Date</p>
            <p className="font-medium text-primary-900">{profile?.move_in_date || "Not set"}</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Preferred Districts</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {profile?.preferred_districts?.length ? (
                profile.preferred_districts.map((d) => (
                  <span key={d} className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs">
                    {d}
                  </span>
                ))
              ) : (
                <span className="text-gray-400 text-sm">None selected</span>
              )}
            </div>
          </div>
          </div>
        </Card>
      </FadeIn>

      <FadeIn delay={0.3}>
        <Card className="hover:shadow-card-hover transition-shadow duration-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-primary-900">Subscription</h2>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
            (profile?.subscription_tier || "free") === "free" ? "bg-gray-100 text-gray-700" :
            (profile?.subscription_tier || "free") === "standard" ? "bg-accent-500 text-white" :
            "bg-primary-900 text-white"
          }`}>
            {(profile?.subscription_tier || "free").charAt(0).toUpperCase() + (profile?.subscription_tier || "free").slice(1)}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Current Plan</p>
            <p className="font-medium text-primary-900 capitalize">{profile?.subscription_tier || "Free"}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Applications Used</p>
            <p className="font-medium text-primary-900">
              {(profile.subscription_tier || "free") === "free"
                ? `2 / ${TIER_LIMITS.free.maxApplications}`
                : "Unlimited"}
            </p>
          </div>
        </div>
        <Link
          href="/pricing"
          className="mt-4 inline-flex items-center gap-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
        >
          {(profile.subscription_tier || "free") === "free" ? "Upgrade plan" : "Manage subscription"}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
          </Link>
        </Card>
      </FadeIn>

      <FadeIn delay={0.4}>
        <Card className="hover:shadow-card-hover transition-shadow duration-200">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Documents</h2>
          {profile?.documents?.length ? (
          <ul className="space-y-2">
            {profile.documents.map((doc) => (
              <li key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-primary-900 capitalize text-sm">{doc.type.replace("_", " ")}</p>
                    <p className="text-xs text-gray-500">{doc.file_name}</p>
                  </div>
                </div>
                <span className="text-success text-xs font-medium flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Uploaded
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-6 text-gray-400">
            <p>No documents uploaded</p>
            <Link href="/onboarding" className="text-sm text-primary-500 hover:text-primary-700 mt-1 inline-block">
              Upload documents &rarr;
            </Link>
          </div>
          )}
        </Card>
      </FadeIn>
    </div>
  );
}
