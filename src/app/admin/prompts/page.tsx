"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { mockPromptTemplates } from "@/mocks/admin";

export default function PromptTemplatesPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const togglePreview = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-900">Prompt Templates</h1>
        <p className="text-sm text-gray-500 mt-1">Manage LLM prompt configurations for application generation, scam detection, and more</p>
      </div>

      <div className="space-y-4">
        {mockPromptTemplates.map((template) => (
          <Card key={template.id} padding="md">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-primary-900">{template.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{template.description}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="inline-flex items-center rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-700">
                    {template.model}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                    {template.version}
                  </span>
                  <span className="text-xs text-gray-500 ml-2">
                    Modified {template.last_modified}
                  </span>
                </div>
                <div className="mt-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => togglePreview(template.id)}
                  >
                    {expandedId === template.id ? "Hide Preview" : "Show Preview"}
                  </Button>
                </div>
                {expandedId === template.id && (
                  <pre className="mt-3 p-3 bg-gray-50 rounded-lg text-xs text-gray-700 overflow-x-auto border border-gray-200">
System: You are a professional German rental application writer.
Your task is to create compelling, personalized application letters
that help users secure apartments in competitive German housing markets.

Use formal German language (Sie form), maintain professionalism,
and highlight user qualifications without exaggeration.
                  </pre>
                )}
              </div>
              <Button variant="outline" size="sm" disabled className="opacity-50 cursor-not-allowed" title="Prompt editing available in next release">
                Edit
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
