"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { generateMockApplications } from "@/lib/application.service";
import type { Application } from "@/types";

import { APPLICATION_STATUS } from "@/config/status";
import BackButton from "@/components/ui/BackButton";
import NotFoundState from "@/components/ui/NotFoundState";
import FadeIn from "@/components/motion/FadeIn";

const statusConfig = APPLICATION_STATUS;

export default function ApplicationDetailClient() {
  const params = useParams();
  const router = useRouter();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"de" | "en">("de");
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState("");
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const id = params.id as string;
    // Mock data lookup — will be replaced with Firestore query
    const mock = generateMockApplications().find((a) => a.id === id);
    setApplication(mock || null);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-4 max-w-3xl mx-auto">
        <div className="bg-gray-200 rounded h-8 w-1/3" />
        <div className="bg-gray-200 rounded-card h-64" />
      </div>
    );
  }

  if (!application) {
    return <NotFoundState backHref="/applications" />;
  }

  const config = statusConfig[application.status];
  const currentText = activeTab === "de" ? application.generated_text_de : application.generated_text_en;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(editing ? editText : currentText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleEdit = () => {
    setEditText(currentText);
    setEditing(true);
  };

  const handleSaveEdit = () => {
    // In real app: updateApplication(application.id, { generated_text_de/en: editText })
    setEditing(false);
  };

  const handleSend = () => {
    // Mock status update — will be replaced with markApplicationSent(application.id)
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back */}
      <BackButton href="/applications" />

      {/* Header */}
      <FadeIn delay={0.1}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-primary-900">{application.listing_title}</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {application.listing_district}, {application.listing_city} &middot; €{application.listing_rent_warm}/mo
            </p>
          </div>
          <span className={`text-xs font-medium px-3 py-1.5 rounded-full ${config.color}`}>
            {config.label}
          </span>
        </div>
      </FadeIn>

      {/* Timeline */}
      <FadeIn delay={0.2}>
        <Card padding="sm">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <div>
            <span className="font-medium text-primary-900">Created</span>{" "}
            {new Date(application.created_at).toLocaleDateString("en-GB", { month: "short", day: "numeric", year: "numeric" })}
          </div>
          {application.sent_at && (
            <>
              <span className="text-gray-300">&rarr;</span>
              <div>
                <span className="font-medium text-primary-900">Sent</span>{" "}
                {new Date(application.sent_at).toLocaleDateString("en-GB", { month: "short", day: "numeric", year: "numeric" })}
              </div>
            </>
          )}
          {application.landlord_response && (
            <>
              <span className="text-gray-300">&rarr;</span>
              <div>
                <span className="font-medium text-primary-900">Response received</span>
              </div>
            </>
          )}
        </div>
        </Card>
      </FadeIn>

      {/* Landlord response */}
      {application.landlord_response && (
        <FadeIn delay={0.3}>
          <Card className="border-l-4 border-l-success">
            <h3 className="text-sm font-semibold text-primary-900 mb-2">Landlord Response</h3>
            <p className="text-sm text-gray-700">{application.landlord_response}</p>
          </Card>
        </FadeIn>
      )}

      {/* Application text */}
      <FadeIn delay={application.landlord_response ? 0.4 : 0.3}>
        <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-primary-900">Application Letter</h2>
          <div className="flex gap-1 bg-gray-100 rounded-lg p-0.5">
            <button
              onClick={() => { setActiveTab("de"); setEditing(false); }}
              className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "de" ? "bg-white text-primary-900 shadow-sm" : "text-gray-500"
              }`}
            >
              Deutsch
            </button>
            <button
              onClick={() => { setActiveTab("en"); setEditing(false); }}
              className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "en" ? "bg-white text-primary-900 shadow-sm" : "text-gray-500"
              }`}
            >
              English
            </button>
          </div>
        </div>

        {editing ? (
          <div>
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full h-72 p-4 text-sm text-gray-700 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <div className="flex gap-2 mt-3">
              <Button size="sm" onClick={handleSaveEdit}>Save changes</Button>
              <Button size="sm" variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </div>
        ) : (
          <div className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-lg p-4">
            {currentText}
          </div>
        )}
        </Card>
      </FadeIn>

      {/* Action buttons */}
      <div className="flex items-center gap-3 sticky bottom-4">
        {application.status === "draft" && (
          <Button size="lg" onClick={handleSend} className="flex-1" disabled={sent}>
            {sent ? "Sent!" : "Send Application"}
          </Button>
        )}
        {!editing && (
          <Button variant="outline" size="lg" onClick={handleEdit}>
            Edit
          </Button>
        )}
        <Button variant="outline" size="lg" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy"}
        </Button>
        <Button
          variant="ghost"
          size="lg"
          onClick={() => router.push(`/listings/${application.listingId}`)}
        >
          View Listing
        </Button>
      </div>
    </div>
  );
}
