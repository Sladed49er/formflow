"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  GripVertical,
  Plus,
  Trash2,
  Eye,
  Save,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { IntakeFieldDef } from "@/data/intake-templates";

const FIELD_TYPES = [
  { value: "text", label: "Text" },
  { value: "number", label: "Number" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "date", label: "Date" },
  { value: "select", label: "Dropdown" },
  { value: "multiselect", label: "Multi-Select" },
  { value: "checkbox", label: "Checkbox" },
  { value: "textarea", label: "Long Text" },
  { value: "yesno", label: "Yes/No" },
];

export default function EditFormPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  // In production, load from database
  const [fields, setFields] = useState<IntakeFieldDef[]>([
    { id: "first_name", type: "text", label: "First Name", required: true, section: "Contact Information", order: 1 },
    { id: "last_name", type: "text", label: "Last Name", required: true, section: "Contact Information", order: 2 },
    { id: "email", type: "email", label: "Email Address", required: true, section: "Contact Information", order: 3 },
    { id: "phone", type: "phone", label: "Phone Number", required: true, section: "Contact Information", order: 4 },
  ]);

  const [expandedField, setExpandedField] = useState<string | null>(null);

  const sections = Array.from(new Set(fields.map((f) => f.section)));

  const addField = (section: string) => {
    const newField: IntakeFieldDef = {
      id: `field_${Date.now()}`,
      type: "text",
      label: "New Field",
      required: false,
      section,
      order: fields.filter((f) => f.section === section).length + 1,
    };
    setFields([...fields, newField]);
    setExpandedField(newField.id);
  };

  const updateField = (fieldId: string, updates: Partial<IntakeFieldDef>) => {
    setFields(fields.map((f) => (f.id === fieldId ? { ...f, ...updates } : f)));
  };

  const removeField = (fieldId: string) => {
    setFields(fields.filter((f) => f.id !== fieldId));
  };

  const addSection = () => {
    const newSection = `Section ${sections.length + 1}`;
    addField(newSection);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Form</h1>
            <p className="text-sm text-gray-500 mt-1">Customize fields, sections, and conditional logic.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Field Editor */}
      {sections.map((section) => (
        <Card key={section}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">{section}</CardTitle>
              <Badge variant="secondary">
                {fields.filter((f) => f.section === section).length} fields
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {fields
              .filter((f) => f.section === section)
              .sort((a, b) => a.order - b.order)
              .map((field) => {
                const isExpanded = expandedField === field.id;
                return (
                  <div
                    key={field.id}
                    className={cn(
                      "rounded-lg border transition-colors",
                      isExpanded ? "border-amber-300 bg-amber-50/50" : "border-gray-200 bg-white"
                    )}
                  >
                    <div
                      className="flex items-center gap-3 px-4 py-3 cursor-pointer"
                      onClick={() => setExpandedField(isExpanded ? null : field.id)}
                    >
                      <GripVertical className="h-4 w-4 text-gray-300 cursor-grab" />
                      <div className="flex-1 min-w-0">
                        <span className="font-medium text-sm text-gray-900">{field.label}</span>
                        <span className="ml-2 text-xs text-gray-400">{field.type}</span>
                        {field.required && (
                          <span className="ml-1 text-xs text-red-400">required</span>
                        )}
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                    {isExpanded && (
                      <div className="px-4 pb-4 space-y-3 border-t border-gray-100 pt-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <Label className="text-xs">Label</Label>
                            <Input
                              value={field.label}
                              onChange={(e) => updateField(field.id, { label: e.target.value })}
                              className="h-8 text-sm"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Field Type</Label>
                            <Select
                              value={field.type}
                              onChange={(e) =>
                                updateField(field.id, { type: e.target.value as IntakeFieldDef["type"] })
                              }
                              className="h-8 text-sm"
                            >
                              {FIELD_TYPES.map((ft) => (
                                <option key={ft.value} value={ft.value}>
                                  {ft.label}
                                </option>
                              ))}
                            </Select>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <Label className="text-xs">Placeholder</Label>
                            <Input
                              value={field.placeholder ?? ""}
                              onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                              className="h-8 text-sm"
                              placeholder="Placeholder text..."
                            />
                          </div>
                          <div className="flex items-end gap-4">
                            <label className="flex items-center gap-2 text-sm cursor-pointer">
                              <input
                                type="checkbox"
                                checked={field.required}
                                onChange={(e) => updateField(field.id, { required: e.target.checked })}
                                className="rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                              />
                              Required
                            </label>
                          </div>
                        </div>
                        {(field.type === "select" || field.type === "multiselect") && (
                          <div className="space-y-1">
                            <Label className="text-xs">Options (one per line)</Label>
                            <textarea
                              value={(field.options ?? []).join("\n")}
                              onChange={(e) =>
                                updateField(field.id, {
                                  options: e.target.value.split("\n").filter(Boolean),
                                })
                              }
                              className="flex w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                              rows={3}
                            />
                          </div>
                        )}
                        {/* Conditional logic */}
                        <div className="space-y-1">
                          <Label className="text-xs text-gray-500">Conditional Display (optional)</Label>
                          <div className="grid grid-cols-2 gap-2">
                            <Select
                              value={field.condition?.field ?? ""}
                              onChange={(e) =>
                                updateField(field.id, {
                                  condition: e.target.value
                                    ? { field: e.target.value, value: field.condition?.value ?? "" }
                                    : undefined,
                                })
                              }
                              className="h-8 text-sm"
                            >
                              <option value="">Always show</option>
                              {fields
                                .filter((f) => f.id !== field.id)
                                .map((f) => (
                                  <option key={f.id} value={f.id}>
                                    {f.label}
                                  </option>
                                ))}
                            </Select>
                            {field.condition?.field && (
                              <Input
                                value={field.condition.value}
                                onChange={(e) =>
                                  updateField(field.id, {
                                    condition: { field: field.condition!.field, value: e.target.value },
                                  })
                                }
                                placeholder="equals value..."
                                className="h-8 text-sm"
                              />
                            )}
                          </div>
                        </div>
                        <div className="flex justify-end pt-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            onClick={() => removeField(field.id)}
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            <Button
              variant="ghost"
              size="sm"
              className="w-full border border-dashed border-gray-300 text-gray-500 hover:border-amber-400 hover:text-amber-600"
              onClick={() => addField(section)}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Field
            </Button>
          </CardContent>
        </Card>
      ))}

      <Button
        variant="outline"
        className="w-full border-dashed"
        onClick={addSection}
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Section
      </Button>
    </div>
  );
}
