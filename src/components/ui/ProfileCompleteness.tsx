"use client";

import { useAuth } from "@/hooks/useAuth";
import { calculateProfileCompleteness } from "@/lib/user.service";
import Card from "@/components/ui/Card";
import Link from "next/link";

interface MissingItem {
  label: string;
  href: string;
}

export default function ProfileCompleteness() {
  const { profile } = useAuth();

  const score = profile ? calculateProfileCompleteness(profile) : 0;

  const getColor = () => {
    if (score >= 80) return "bg-success";
    if (score >= 50) return "bg-warning";
    return "bg-danger";
  };

  const getMissing = (): MissingItem[] => {
    if (!profile) {
      return [
        { label: "Name", href: "/onboarding" },
        { label: "Nationality", href: "/onboarding" },
        { label: "Budget", href: "/onboarding" },
        { label: "Move-in date", href: "/onboarding" },
        { label: "Preferred districts", href: "/onboarding" },
        { label: "Documents (Schufa, ID)", href: "/onboarding" },
      ];
    }
    const missing: MissingItem[] = [];
    if (!profile.name) missing.push({ label: "Name", href: "/onboarding" });
    if (!profile.nationality) missing.push({ label: "Nationality", href: "/onboarding" });
    if (!profile.budget_max) missing.push({ label: "Budget", href: "/onboarding" });
    if (!profile.move_in_date) missing.push({ label: "Move-in date", href: "/onboarding" });
    if (!profile.preferred_districts?.length) missing.push({ label: "Preferred districts", href: "/onboarding" });
    if (!profile.documents?.length) missing.push({ label: "Documents (Schufa, ID)", href: "/onboarding" });
    return missing;
  };

  const missing = getMissing();

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-primary-900">Profile Completeness</h2>
        <span className="text-2xl font-bold text-primary-900">{score}%</span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
        <div
          className={`h-3 rounded-full transition-all duration-500 ${getColor()}`}
          style={{ width: `${score}%` }}
        />
      </div>

      {missing.length > 0 && (
        <div>
          <p className="text-sm text-gray-500 mb-2">Missing:</p>
          <ul className="space-y-1">
            {missing.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-gray-600 hover:text-primary-700 flex items-center gap-2 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-danger inline-block flex-shrink-0" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/onboarding"
            className="mt-4 inline-block text-sm text-primary-500 hover:text-primary-700 font-medium"
          >
            Complete your profile &rarr;
          </Link>
        </div>
      )}

      {missing.length === 0 && (
        <p className="text-sm text-success font-medium">Your profile is complete!</p>
      )}
    </Card>
  );
}
