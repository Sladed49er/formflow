"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SYSTEM_TEMPLATES } from "@/data/intake-templates";
import { cn } from "@/lib/utils";
import {
  Car,
  Home,
  Building2,
  HardHat,
  Briefcase,
  Shield,
  Truck,
  Umbrella,
  Heart,
  Users,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const templateIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  PERSONAL_AUTO: Car,
  HOMEOWNERS: Home,
  RENTERS: Users,
  COMMERCIAL_GL: Building2,
  BOP: Briefcase,
  WORKERS_COMP: HardHat,
  PROFESSIONAL_LIABILITY: Shield,
  COMMERCIAL_AUTO: Truck,
  UMBRELLA: Umbrella,
  LIFE: Heart,
  CUSTOM: Sparkles,
};

export default function NewFormPage() {
  const router = useRouter();
  const [step, setStep] = useState<"template" | "details">("template");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    welcomeMessage: "",
    thankYouMessage: "",
  });
  const [creating, setCreating] = useState(false);

  const selectedTemplate = SYSTEM_TEMPLATES.find((t) => t.type === selectedType);

  const handleCreate = async () => {
    if (!selectedTemplate) return;
    setCreating(true);

    // In production, this would call tRPC to create the form
    // For now, just redirect to the forms list
    setTimeout(() => {
      router.push("/forms");
    }, 500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Intake Form</h1>
          <p className="text-sm text-gray-500 mt-1">
            {step === "template"
              ? "Choose an intake template to get started."
              : "Name your form and customize the messages."}
          </p>
        </div>
      </div>

      {step === "template" ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SYSTEM_TEMPLATES.map((template) => {
              const Icon = templateIcons[template.type] ?? Sparkles;
              const isSelected = selectedType === template.type;
              return (
                <button
                  key={template.type}
                  onClick={() => setSelectedType(template.type)}
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-5 text-left transition-all cursor-pointer",
                    isSelected
                      ? "border-amber-500 bg-amber-50 ring-2 ring-amber-500"
                      : "border-gray-200 bg-white hover:border-amber-300 hover:bg-amber-50/50"
                  )}
                >
                  <div
                    className={cn(
                      "rounded-lg p-2 mb-3",
                      isSelected ? "bg-amber-500 text-white" : "bg-gray-100 text-gray-500"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm">{template.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {template.fields.length} fields across{" "}
                    {new Set(template.fields.map((f) => f.section)).size} sections
                  </p>
                </button>
              );
            })}
            {/* Custom option */}
            <button
              onClick={() => setSelectedType("CUSTOM")}
              className={cn(
                "flex flex-col items-start rounded-xl border p-5 text-left transition-all cursor-pointer border-dashed",
                selectedType === "CUSTOM"
                  ? "border-amber-500 bg-amber-50 ring-2 ring-amber-500"
                  : "border-gray-300 bg-white hover:border-amber-300"
              )}
            >
              <div
                className={cn(
                  "rounded-lg p-2 mb-3",
                  selectedType === "CUSTOM" ? "bg-amber-500 text-white" : "bg-gray-100 text-gray-500"
                )}
              >
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">Custom Form</h3>
              <p className="text-xs text-gray-500 mt-1">Build from scratch with the form editor</p>
            </button>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => setStep("details")} disabled={!selectedType}>
              Continue
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Form Details</CardTitle>
            <CardDescription>
              Using template: <strong>{selectedTemplate?.name ?? "Custom"}</strong>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Form Name</Label>
              <Input
                id="name"
                placeholder="e.g., Personal Auto Quote Request"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <p className="text-xs text-gray-500">Internal name for your reference. Prospects will not see this.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="welcome">Welcome Message</Label>
              <Textarea
                id="welcome"
                placeholder={selectedTemplate?.welcomeMessage ?? "Welcome! Please fill out this form."}
                value={formData.welcomeMessage}
                onChange={(e) => setFormData({ ...formData, welcomeMessage: e.target.value })}
                rows={3}
              />
              <p className="text-xs text-gray-500">Shown at the top of the form when prospects open the link.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="thankyou">Thank You Message</Label>
              <Textarea
                id="thankyou"
                placeholder={selectedTemplate?.thankYouMessage ?? "Thank you for your submission!"}
                value={formData.thankYouMessage}
                onChange={(e) => setFormData({ ...formData, thankYouMessage: e.target.value })}
                rows={3}
              />
              <p className="text-xs text-gray-500">Shown after the prospect submits the form.</p>
            </div>

            {/* Field Preview */}
            {selectedTemplate && (
              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-medium text-gray-900 mb-3">
                  Included Fields ({selectedTemplate.fields.length})
                </h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {Array.from(new Set(selectedTemplate.fields.map((f) => f.section))).map(
                    (section) => (
                      <div key={section} className="rounded-lg bg-gray-50 p-3">
                        <p className="text-xs font-medium text-gray-500 uppercase mb-1">{section}</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedTemplate.fields
                            .filter((f) => f.section === section)
                            .map((f) => (
                              <span
                                key={f.id}
                                className="inline-flex items-center rounded-md bg-white px-2 py-0.5 text-xs text-gray-600 border border-gray-200"
                              >
                                {f.label}
                                {f.required && <span className="text-red-400 ml-0.5">*</span>}
                              </span>
                            ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={() => setStep("template")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <Button onClick={handleCreate} disabled={!formData.name || creating} className="flex-1">
                {creating ? "Creating..." : "Create Form & Get Share Link"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
