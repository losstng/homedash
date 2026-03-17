"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import type { Listing, User } from "@/types";
import { generateMockApplicationDe, generateMockApplicationEn } from "@/lib/application.service";

interface GenerateModalProps {
  listing: Listing;
  profile: Partial<User> | null;
  onClose: () => void;
  onGenerated: (textDe: string, textEn: string) => void;
}

type Stage = "confirm" | "generating" | "ready";

export default function GenerateModal({ listing, profile, onClose, onGenerated }: GenerateModalProps) {
  const [stage, setStage] = useState<Stage>("confirm");
  const [textDe, setTextDe] = useState("");
  const [textEn, setTextEn] = useState("");
  const [activeTab, setActiveTab] = useState<"de" | "en">("de");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setStage("generating");

    // Simulate Claude API delay
    await new Promise((r) => setTimeout(r, 4000));

    const de = generateMockApplicationDe(listing, profile || {});
    const en = generateMockApplicationEn(listing, profile || {});
    setTextDe(de);
    setTextEn(en);
    setStage("ready");
  };

  const handleCopy = async () => {
    const text = activeTab === "de" ? textDe : textEn;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    onGenerated(textDe, textEn);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-card shadow-lg max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-bold text-primary-900">Generate Application</h2>
              <p className="text-sm text-gray-500 mt-0.5">{listing.title}</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {listing.district}, {listing.city} &middot; €{listing.rent_warm}/mo
              </p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {stage === "confirm" && (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-900">AI Application Letter</h3>
              <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
                Claude will generate a personalized German rental application letter based on your profile and this listing&apos;s details.
              </p>
              <Card className="mt-6 text-left" padding="sm">
                <p className="text-xs font-medium text-gray-500 mb-2">Will include:</p>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    Your name, nationality, and background
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    Budget and move-in date
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    Available documents (Schufa, ID, income)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    Listing-specific details
                  </li>
                </ul>
              </Card>
            </div>
          )}

          {stage === "generating" && (
            <div className="text-center py-16">
              <div className="animate-spin h-10 w-10 border-4 border-primary-500 border-t-transparent rounded-full mx-auto" />
              <p className="text-sm text-gray-500 mt-4">Generating your application with Claude AI...</p>
              <p className="text-xs text-gray-400 mt-1">This usually takes a few seconds</p>
            </div>
          )}

          {stage === "ready" && (
            <div>
              {/* Language tabs */}
              <div className="flex gap-1 mb-4 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab("de")}
                  className={`flex-1 text-sm font-medium py-2 rounded-md transition-colors ${
                    activeTab === "de" ? "bg-white text-primary-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Deutsch
                </button>
                <button
                  onClick={() => setActiveTab("en")}
                  className={`flex-1 text-sm font-medium py-2 rounded-md transition-colors ${
                    activeTab === "en" ? "bg-white text-primary-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  English
                </button>
              </div>

              {/* Editable text area */}
              <textarea
                value={activeTab === "de" ? textDe : textEn}
                onChange={(e) => (activeTab === "de" ? setTextDe(e.target.value) : setTextEn(e.target.value))}
                className="w-full h-64 p-4 text-sm text-gray-700 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-400 mt-1">You can edit the text before saving or sending</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex items-center gap-3">
          {stage === "confirm" && (
            <>
              <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
              <Button onClick={handleGenerate} className="flex-1">Generate with AI</Button>
            </>
          )}
          {stage === "generating" && (
            <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
          )}
          {stage === "ready" && (
            <>
              <Button variant="outline" onClick={handleCopy} className="flex-shrink-0">
                {copied ? "Copied!" : "Copy"}
              </Button>
              <Button variant="outline" onClick={handleGenerate} className="flex-shrink-0">
                Regenerate with AI
              </Button>
              <Button onClick={handleSave} className="flex-1">
                Save as Draft
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
