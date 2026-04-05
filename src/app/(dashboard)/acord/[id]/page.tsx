"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ACORD_TEMPLATES, type AcordFieldDef } from "@/data/acord-templates";
import {
  ArrowLeft,
  Save,
  Download,
  Eye,
  CheckCircle2,
  FileText,
} from "lucide-react";

export default function AcordFormEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  // In production, load from database. For now, use ACORD 25 template.
  const template = ACORD_TEMPLATES[0]; // ACORD 25
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const sections = useMemo(() => {
    const sectionMap = new Map<string, AcordFieldDef[]>();
    for (const field of template.fields) {
      const existing = sectionMap.get(field.section) || [];
      existing.push(field);
      sectionMap.set(field.section, existing);
    }
    return Array.from(sectionMap.entries());
  }, [template.fields]);

  const totalFields = template.fields.filter((f) => f.type !== "checkbox").length;
  const filledFields = template.fields
    .filter((f) => f.type !== "checkbox")
    .filter((f) => fieldValues[f.id] && fieldValues[f.id].trim() !== "").length;
  const completionPct = totalFields > 0 ? Math.round((filledFields / totalFields) * 100) : 0;

  const handleFieldChange = (fieldId: string, value: string) => {
    setFieldValues((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleCheckboxChange = (fieldId: string, checked: boolean) => {
    setFieldValues((prev) => ({ ...prev, [fieldId]: checked ? "true" : "false" }));
  };

  const handleExportPdf = async () => {
    try {
      const res = await fetch("/api/v1/status"); // placeholder
      // In production, POST to a PDF generation endpoint
      alert("PDF export would be triggered here. Field values collected successfully.");
    } catch {
      alert("PDF export is not yet connected to the backend.");
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/acord">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-bold text-gray-900">
                ACORD {template.formNumber}
              </h1>
              <Badge variant="secondary">Draft</Badge>
            </div>
            <p className="text-xs text-gray-500">{template.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Progress value={completionPct} className="w-24" />
            <span className="text-gray-500 text-xs font-medium">{completionPct}%</span>
          </div>
          <Button variant="outline" size="sm" disabled={saving}>
            <Save className="h-4 w-4 mr-1" />
            Save Draft
          </Button>
          <Button size="sm" onClick={handleExportPdf}>
            <Download className="h-4 w-4 mr-1" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Side-by-side: Fields left, Preview right */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Field Editor */}
        <div className="w-1/2 border-r border-gray-200 overflow-y-auto bg-white">
          <Tabs defaultValue={sections[0]?.[0] ?? ""}>
            <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 pt-3">
              <TabsList className="flex flex-wrap gap-1">
                {sections.map(([sectionName]) => (
                  <TabsTrigger key={sectionName} value={sectionName} className="text-xs">
                    {sectionName}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {sections.map(([sectionName, sectionFields]) => (
              <TabsContent key={sectionName} value={sectionName} className="p-4 space-y-4">
                <h3 className="font-semibold text-gray-900 text-sm border-b border-gray-100 pb-2">
                  {sectionName}
                </h3>
                {sectionFields
                  .sort((a, b) => a.order - b.order)
                  .map((field) => (
                    <div key={field.id} className="space-y-1.5">
                      <Label className="text-xs font-medium text-gray-600">
                        {field.label}
                        {field.required && <span className="text-red-400 ml-0.5">*</span>}
                      </Label>
                      {field.type === "checkbox" ? (
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={fieldValues[field.id] === "true"}
                            onChange={(e) => handleCheckboxChange(field.id, e.target.checked)}
                            className="rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                          />
                          <span className="text-sm text-gray-700">{field.label}</span>
                        </label>
                      ) : field.type === "textarea" ? (
                        <Textarea
                          value={fieldValues[field.id] ?? ""}
                          onChange={(e) => handleFieldChange(field.id, e.target.value)}
                          rows={3}
                          className="text-sm"
                        />
                      ) : field.type === "select" ? (
                        <select
                          value={fieldValues[field.id] ?? ""}
                          onChange={(e) => handleFieldChange(field.id, e.target.value)}
                          className="flex h-9 w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                        >
                          <option value="">Select...</option>
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <Input
                          type={field.type === "date" ? "date" : field.type === "number" ? "number" : "text"}
                          value={fieldValues[field.id] ?? ""}
                          onChange={(e) => handleFieldChange(field.id, e.target.value)}
                          className="h-9 text-sm"
                        />
                      )}
                    </div>
                  ))}
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Right: Form Preview */}
        <div className="w-1/2 overflow-y-auto bg-gray-100 p-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 max-w-[600px] mx-auto min-h-[800px]">
            {/* Simulated ACORD form preview */}
            <div className="border-b-2 border-blue-800 pb-3 mb-4 flex items-center justify-between">
              <div>
                <p className="text-blue-800 font-bold text-lg">ACORD</p>
                <p className="text-xs text-gray-500">TM</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-sm">ACORD {template.formNumber}</p>
                <p className="text-xs text-gray-500">{template.name}</p>
              </div>
            </div>

            {/* Date and Certificate Number */}
            <div className="flex justify-between mb-4 text-xs">
              <div>
                <span className="text-blue-800 font-semibold">DATE: </span>
                <span>{fieldValues.date || "___/___/____"}</span>
              </div>
              <div>
                <span className="text-blue-800 font-semibold">CERTIFICATE #: </span>
                <span>{fieldValues.certificateNumber || "________"}</span>
              </div>
            </div>

            {/* Dynamic sections preview */}
            {sections.map(([sectionName, sectionFields]) => (
              <div key={sectionName} className="mb-4">
                <div className="bg-blue-50 px-2 py-1 mb-2 border-b border-blue-200">
                  <p className="text-xs font-bold text-blue-800 uppercase">{sectionName}</p>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 px-1">
                  {sectionFields
                    .filter((f) => f.type !== "checkbox")
                    .sort((a, b) => a.order - b.order)
                    .map((field) => (
                      <div key={field.id} className="py-0.5">
                        <p className="text-[9px] text-blue-700 font-medium uppercase">{field.label}</p>
                        <p className="text-xs text-gray-900 border-b border-gray-200 pb-0.5 min-h-[16px]">
                          {fieldValues[field.id] || ""}
                        </p>
                      </div>
                    ))}
                </div>
                {/* Checkboxes inline */}
                <div className="flex flex-wrap gap-3 px-1 mt-1">
                  {sectionFields
                    .filter((f) => f.type === "checkbox")
                    .map((field) => (
                      <div key={field.id} className="flex items-center gap-1 text-[9px]">
                        <div className="h-3 w-3 border border-gray-400 flex items-center justify-center">
                          {fieldValues[field.id] === "true" && (
                            <span className="text-[8px] font-bold">X</span>
                          )}
                        </div>
                        <span className="text-gray-600">{field.label}</span>
                      </div>
                    ))}
                </div>
              </div>
            ))}

            {/* Footer */}
            <div className="mt-8 pt-2 border-t border-gray-200 text-[8px] text-gray-400 flex justify-between">
              <span>ACORD {template.formNumber}</span>
              <span>Generated by FormFlow</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
