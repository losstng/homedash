"use client";

import { useState, useRef } from "react";
import Button from "@/components/ui/Button";
import type { DocumentType } from "@/types";

const DOCUMENT_TYPES: { type: DocumentType; label: string; description: string }[] = [
  { type: "schufa", label: "Schufa Report", description: "Credit score report" },
  { type: "id_scan", label: "ID / Passport", description: "Government-issued ID" },
  { type: "income_proof", label: "Income Proof", description: "Pay slips or bank statements" },
  { type: "employer_letter", label: "Employer Letter", description: "Employment confirmation" },
];

interface DocumentUploadProps {
  onUpload: (file: File, type: DocumentType) => Promise<void>;
}

export default function DocumentUpload({ onUpload }: DocumentUploadProps) {
  const [uploading, setUploading] = useState<DocumentType | null>(null);
  const [uploaded, setUploaded] = useState<Set<DocumentType>>(new Set());
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const [activeType, setActiveType] = useState<DocumentType | null>(null);

  const handleSelect = (type: DocumentType) => {
    setActiveType(type);
    setError("");
    fileRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeType) return;

    if (file.size > 10 * 1024 * 1024) {
      setError("File must be under 10MB. Please try a smaller file.");
      return;
    }

    try {
      setUploading(activeType);
      await onUpload(file, activeType);
      setUploaded((prev) => new Set(prev).add(activeType));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed. Please try again or use a smaller file.");
    } finally {
      setUploading(null);
      setActiveType(null);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="space-y-3">
      <div className="text-xs text-gray-500 mb-2">
        Max file size: 10MB. Accepted formats: PDF, JPG, PNG
      </div>

      <input
        ref={fileRef}
        type="file"
        className="hidden"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileChange}
      />

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-danger text-sm">{error}</div>
      )}

      {DOCUMENT_TYPES.map(({ type, label, description }) => (
        <div
          key={type}
          className="flex items-center justify-between p-4 rounded-card border border-gray-200"
        >
          <div>
            <p className="font-medium text-primary-900">{label}</p>
            <p className="text-sm text-gray-500">{description}</p>
          </div>
          {uploaded.has(type) ? (
            <span className="text-success text-sm font-medium flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Uploaded
            </span>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSelect(type)}
              isLoading={uploading === type}
            >
              Upload
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
