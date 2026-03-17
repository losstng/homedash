"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Toggle from "@/components/ui/Toggle";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

const apiKeys = [
  { label: "Anthropic API Key", value: "sk-ant-•••••••••••abcd" },
  { label: "Stripe Secret Key", value: "sk_live_•••••••••••efgh" },
  { label: "Firebase Project ID", value: "homedash-mvp-2026" },
];

const rateLimits = [
  { label: "API calls per minute", value: "60" },
  { label: "Scraping interval", value: "15 minutes" },
  { label: "Max concurrent scrapes", value: "3" },
];

export default function SettingsPage() {
  const [aiGeneration, setAiGeneration] = useState(true);
  const [scamDetection, setScamDetection] = useState(true);
  const [userRegistration, setUserRegistration] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showPurgeDialog, setShowPurgeDialog] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [purgeLoading, setPurgeLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleResetStats = async () => {
    setResetLoading(true);
    // Mock reset — will be replaced with Firestore batch update
    await new Promise((r) => setTimeout(r, 1500));
    setResetLoading(false);
    setShowResetDialog(false);
    alert("All stats reset (mock)");
  };

  const handlePurgeCache = async () => {
    setPurgeLoading(true);
    // Mock purge — will be replaced with Redis/Firestore cache clear
    await new Promise((r) => setTimeout(r, 1500));
    setPurgeLoading(false);
    setShowPurgeDialog(false);
    alert("Cache purged (mock)");
  };

  const handleCopyKey = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">System Settings</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage platform configuration, feature flags, and integrations
        </p>
      </div>

      <div className="space-y-6">
        {/* Feature Flags */}
        <Card padding="md">
          <h2 className="text-lg font-bold text-primary-900 mb-4">Feature Flags</h2>
          <div className="space-y-4">
            <Toggle
              label="AI Application Generation"
              description="Enable AI-powered application letter generation"
              checked={aiGeneration}
              onChange={setAiGeneration}
            />
            <Toggle
              label="Scam Detection"
              description="Run scam detection on new listings"
              checked={scamDetection}
              onChange={setScamDetection}
            />
            <Toggle
              label="User Registration"
              description="Allow new user signups"
              checked={userRegistration}
              onChange={setUserRegistration}
            />
            <Toggle
              label="Maintenance Mode"
              description="Show maintenance banner to non-admin users"
              checked={maintenanceMode}
              onChange={setMaintenanceMode}
            />
          </div>
        </Card>

        {/* API Configuration */}
        <Card padding="md">
          <h2 className="text-lg font-bold text-primary-900 mb-4">API Configuration</h2>
          <div className="space-y-3">
            {apiKeys.map((key) => (
              <div key={key.label} className="flex items-center justify-between">
                <p className="text-sm font-medium text-primary-900">{key.label}</p>
                <div className="flex items-center gap-2">
                  <code className="text-sm text-gray-500 font-mono">{key.value}</code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopyKey(key.label, key.value)}
                  >
                    {copiedKey === key.label ? "Copied!" : "Copy"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Rate Limits */}
        <Card padding="md">
          <h2 className="text-lg font-bold text-primary-900 mb-4">Rate Limits</h2>
          <div className="space-y-3">
            {rateLimits.map((limit) => (
              <div key={limit.label} className="flex items-center justify-between">
                <p className="text-sm font-medium text-primary-900">{limit.label}</p>
                <p className="text-sm text-gray-500">{limit.value}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Danger Zone */}
        <Card padding="md" className="border border-danger/20">
          <h2 className="text-lg font-bold text-primary-900 mb-4">Danger Zone</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-primary-900">Reset All Stats</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Reset all analytics and counters to zero
                </p>
              </div>
              <Button variant="danger" size="sm" onClick={() => setShowResetDialog(true)}>
                Reset
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-primary-900">Purge Cache</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Clear all cached data including listings
                </p>
              </div>
              <Button variant="danger" size="sm" onClick={() => setShowPurgeDialog(true)}>
                Purge
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Reset Stats Confirmation */}
      <ConfirmDialog
        isOpen={showResetDialog}
        onClose={() => setShowResetDialog(false)}
        onConfirm={handleResetStats}
        title="Reset all statistics?"
        message="This will permanently reset all analytics and counters to zero. This cannot be undone."
        confirmLabel="Reset Stats"
        cancelLabel="Cancel"
        variant="danger"
        loading={resetLoading}
      />

      {/* Purge Cache Confirmation */}
      <ConfirmDialog
        isOpen={showPurgeDialog}
        onClose={() => setShowPurgeDialog(false)}
        onConfirm={handlePurgeCache}
        title="Purge cache?"
        message="This will clear all cached data including listings. Users may experience slower load times temporarily."
        confirmLabel="Purge Cache"
        cancelLabel="Cancel"
        variant="danger"
        loading={purgeLoading}
      />
    </div>
  );
}
