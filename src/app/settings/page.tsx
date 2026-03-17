"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Toggle from "@/components/ui/Toggle";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { generateMockNotificationPreferences } from "@/mocks/notifications";
import type { NotificationPreference } from "@/types";
import FadeIn from "@/components/motion/FadeIn";

export default function SettingsPage() {
  const [preferences, setPreferences] = useState<NotificationPreference[]>(
    generateMockNotificationPreferences
  );
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const handleToggle = (
    type: NotificationPreference["type"],
    channel: "push" | "email",
    value: boolean
  ) => {
    setPreferences((prev) =>
      prev.map((pref) =>
        pref.type === type
          ? { ...pref, channels: { ...pref.channels, [channel]: value } }
          : pref
      )
    );
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    // Mock save — will be replaced with Firestore update
    setSavedSuccess(true);
    setHasUnsavedChanges(false);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleDeleteAccount = async () => {
    setDeleteLoading(true);
    // Mock delete — will be replaced with Firebase Auth deletion + Firestore cleanup
    await new Promise((r) => setTimeout(r, 1500));
    setDeleteLoading(false);
    setShowDeleteDialog(false);
    // In production, this would sign out and redirect to home
    alert("Account deleted (mock)");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <FadeIn>
        <h1 className="text-2xl font-bold text-primary-900">Settings</h1>
      </FadeIn>

      {/* Language */}
      <FadeIn delay={0.1}>
        <Card>
        <h2 className="text-lg font-semibold text-primary-900 mb-1">Language</h2>
        <p className="text-sm text-gray-400 mb-4">Display language for the application</p>
        <p className="text-sm font-medium text-primary-900">English</p>
        </Card>
      </FadeIn>

      {/* Notifications */}
      <FadeIn delay={0.2}>
        <Card>
          <h2 className="text-lg font-semibold text-primary-900 mb-1">Notifications</h2>
        <p className="text-sm text-gray-400 mb-4">Control how and when you receive alerts</p>

        {/* Channel column headers */}
        <div className="flex justify-end gap-6 mb-3 pr-1">
          <span className="text-xs font-medium text-gray-500 w-11 text-center">Push</span>
          <span className="text-xs font-medium text-gray-500 w-11 text-center">Email</span>
        </div>

        <div className="space-y-4">
          {preferences.map((pref, idx) => (
            <div key={pref.type}>
              {idx > 0 && <hr className="border-gray-100 mb-4" />}
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0 mr-4">
                  <p className="text-sm font-medium text-primary-900">{pref.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{pref.description}</p>
                </div>
                <div className="flex gap-6 flex-shrink-0">
                  <Toggle
                    label=""
                    checked={pref.channels.push}
                    onChange={(v) => handleToggle(pref.type, "push", v)}
                  />
                  <Toggle
                    label=""
                    checked={pref.channels.email}
                    onChange={(v) => handleToggle(pref.type, "email", v)}
                  />
                </div>
              </div>
            </div>
          ))}
          </div>
        </Card>
      </FadeIn>

      {/* Danger zone */}
      <FadeIn delay={0.3}>
        <Card className="border border-danger/20">
        <h2 className="text-lg font-semibold text-danger mb-2">Danger Zone</h2>
        <p className="text-sm text-gray-500 mb-4">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="border-danger text-danger hover:bg-danger/5"
          onClick={() => setShowDeleteDialog(true)}
        >
          Delete account
          </Button>
        </Card>
      </FadeIn>

      {/* Delete Account Confirmation */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteAccount}
        title="Delete your account?"
        message="This will permanently delete your account and all data. This cannot be undone."
        confirmLabel="Delete Account"
        cancelLabel="Cancel"
        variant="danger"
        loading={deleteLoading}
      />

      {/* Save */}
      <div className="flex items-center gap-3">
        <Button onClick={handleSave}>
          {savedSuccess ? "Saved!" : "Save settings"}
        </Button>
        {hasUnsavedChanges && !savedSuccess && (
          <span className="text-sm text-warning font-medium">Unsaved changes</span>
        )}
        {savedSuccess && (
          <span className="text-sm text-success">Settings saved successfully</span>
        )}
      </div>
    </div>
  );
}
