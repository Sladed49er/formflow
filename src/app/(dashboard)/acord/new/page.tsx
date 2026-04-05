"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ACORD_TEMPLATES } from "@/data/acord-templates";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, FileCheck } from "lucide-react";

export default function NewAcordFormPage() {
  const router = useRouter();
  const [selectedForm, setSelectedForm] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const handleCreate = () => {
    if (!selectedForm) return;
    setCreating(true);
    // In production, create the form via tRPC, then redirect to the editor
    setTimeout(() => {
      router.push("/acord");
    }, 500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/acord">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Generate ACORD Form</h1>
          <p className="text-sm text-gray-500 mt-1">Select a form type to get started.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ACORD_TEMPLATES.map((template) => (
          <button
            key={template.formNumber}
            onClick={() => setSelectedForm(template.formNumber)}
            className={cn(
              "flex flex-col items-start rounded-xl border p-5 text-left transition-all cursor-pointer",
              selectedForm === template.formNumber
                ? "border-amber-500 bg-amber-50 ring-2 ring-amber-500"
                : "border-gray-200 bg-white hover:border-amber-300 hover:bg-amber-50/50"
            )}
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className={cn(
                  "rounded-lg p-2",
                  selectedForm === template.formNumber
                    ? "bg-amber-500 text-white"
                    : "bg-gray-100 text-gray-500"
                )}
              >
                <FileCheck className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-gray-900">ACORD {template.formNumber}</h3>
            </div>
            <p className="text-sm font-medium text-gray-700">{template.name}</p>
            <p className="text-xs text-gray-500 mt-1">{template.description}</p>
            <p className="text-xs text-gray-400 mt-2">{template.fields.length} fields</p>
          </button>
        ))}
      </div>

      <div className="flex justify-end gap-3">
        <Link href="/acord">
          <Button variant="outline">Cancel</Button>
        </Link>
        <Button onClick={handleCreate} disabled={!selectedForm || creating}>
          {creating ? "Creating..." : "Create & Start Filling"}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
