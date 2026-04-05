"use client";

import { use, useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { SYSTEM_TEMPLATES, type IntakeFieldDef } from "@/data/intake-templates";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export default function PublicFormPage({
  params,
}: {
  params: Promise<{ shareToken: string }>;
}) {
  const { shareToken } = use(params);

  // In production, fetch form and template from database by shareToken
  // For demo, use the Personal Auto template
  const template = SYSTEM_TEMPLATES[0];
  const brandColor = "#f59e0b";
  const agencyName = "Demo Insurance Agency";
  const welcomeMessage = template.welcomeMessage;
  const thankYouMessage = template.thankYouMessage;

  const sections = Array.from(new Set(template.fields.map((f) => f.section)));
  const [currentPage, setCurrentPage] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Auto-save to localStorage
  const storageKey = `formflow_draft_${shareToken}`;

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        setFormData(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, [storageKey]);

  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      localStorage.setItem(storageKey, JSON.stringify(formData));
    }
  }, [formData, storageKey]);

  const currentSection = sections[currentPage];
  const currentFields = template.fields
    .filter((f) => f.section === currentSection)
    .sort((a, b) => a.order - b.order);

  const totalPages = sections.length;
  const progressPct = Math.round(((currentPage + 1) / totalPages) * 100);

  const isFieldVisible = useCallback(
    (field: IntakeFieldDef) => {
      if (!field.condition) return true;
      return formData[field.condition.field] === field.condition.value;
    },
    [formData]
  );

  const handleChange = (fieldId: string, value: string) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      // In production, POST to submission API
      await new Promise((resolve) => setTimeout(resolve, 1000));
      localStorage.removeItem(storageKey);
      setSubmitted(true);
    } catch {
      alert("There was an error submitting the form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const isLastPage = currentPage === totalPages - 1;

  // Submitted state
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="mx-auto h-16 w-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: brandColor + "20" }}>
              <CheckCircle2 className="h-8 w-8" style={{ color: brandColor }} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h2>
            <p className="text-gray-600">{thankYouMessage}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Brand bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: brandColor }} />

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Agency Header */}
        <div className="text-center mb-8">
          <div
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-white font-bold text-lg mb-3"
            style={{ backgroundColor: brandColor }}
          >
            {agencyName[0]}
          </div>
          <h1 className="text-xl font-bold text-gray-900">{agencyName}</h1>
          {currentPage === 0 && (
            <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">{welcomeMessage}</p>
          )}
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
            <span>
              Section {currentPage + 1} of {totalPages}: {currentSection}
            </span>
            <span>{progressPct}%</span>
          </div>
          <Progress value={progressPct} />
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-1" style={{ backgroundColor: brandColor }} />
          <div className="p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">{currentSection}</h2>

            <div className="space-y-5">
              {currentFields.map((field) => {
                if (!isFieldVisible(field)) return null;

                return (
                  <div key={field.id} className="space-y-1.5">
                    <Label className="text-sm font-medium text-gray-700">
                      {field.label}
                      {field.required && <span className="text-red-400 ml-0.5">*</span>}
                    </Label>
                    {field.helpText && (
                      <p className="text-xs text-gray-400">{field.helpText}</p>
                    )}

                    {field.type === "text" || field.type === "phone" || field.type === "email" ? (
                      <Input
                        type={field.type === "email" ? "email" : field.type === "phone" ? "tel" : "text"}
                        value={formData[field.id] ?? ""}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="h-11"
                      />
                    ) : field.type === "number" ? (
                      <Input
                        type="number"
                        value={formData[field.id] ?? ""}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="h-11"
                      />
                    ) : field.type === "date" ? (
                      <Input
                        type="date"
                        value={formData[field.id] ?? ""}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        required={field.required}
                        className="h-11"
                      />
                    ) : field.type === "select" ? (
                      <Select
                        value={formData[field.id] ?? ""}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        required={field.required}
                        className="h-11"
                      >
                        <option value="">Select...</option>
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </Select>
                    ) : field.type === "textarea" ? (
                      <Textarea
                        value={formData[field.id] ?? ""}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        required={field.required}
                        rows={3}
                      />
                    ) : field.type === "yesno" ? (
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => handleChange(field.id, "yes")}
                          className={cn(
                            "flex-1 rounded-lg border py-3 text-sm font-medium transition-colors cursor-pointer",
                            formData[field.id] === "yes"
                              ? "border-2 text-white"
                              : "border-gray-300 text-gray-700 hover:bg-gray-50"
                          )}
                          style={formData[field.id] === "yes" ? { borderColor: brandColor, backgroundColor: brandColor } : {}}
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => handleChange(field.id, "no")}
                          className={cn(
                            "flex-1 rounded-lg border py-3 text-sm font-medium transition-colors cursor-pointer",
                            formData[field.id] === "no"
                              ? "border-2 text-white"
                              : "border-gray-300 text-gray-700 hover:bg-gray-50"
                          )}
                          style={formData[field.id] === "no" ? { borderColor: brandColor, backgroundColor: brandColor } : {}}
                        >
                          No
                        </button>
                      </div>
                    ) : field.type === "checkbox" ? (
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData[field.id] === "true"}
                          onChange={(e) => handleChange(field.id, e.target.checked ? "true" : "false")}
                          className="rounded border-gray-300 focus:ring-2"
                          style={{ accentColor: brandColor }}
                        />
                        <span className="text-sm text-gray-700">{field.label}</span>
                      </label>
                    ) : (
                      <Input
                        value={formData[field.id] ?? ""}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        className="h-11"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="border-t border-gray-100 px-6 sm:px-8 py-4 flex items-center justify-between bg-gray-50/50">
            <Button
              variant="ghost"
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>

            {isLastPage ? (
              <Button
                onClick={handleSubmit}
                disabled={submitting}
                style={{ backgroundColor: brandColor }}
                className="text-white hover:opacity-90"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit"
                )}
              </Button>
            ) : (
              <Button
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                style={{ backgroundColor: brandColor }}
                className="text-white hover:opacity-90"
              >
                Continue
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </div>

        {/* Auto-save indicator */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Your progress is automatically saved.
        </p>

        {/* Powered by */}
        <p className="text-center text-xs text-gray-300 mt-8">
          Powered by FormFlow
        </p>
      </div>
    </div>
  );
}
