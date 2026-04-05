"use client";

import { use, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  FileCheck,
  CheckCircle2,
  UserPlus,
  Clock,
  Mail,
  Phone,
  MapPin,
  StickyNote,
} from "lucide-react";

export default function SubmissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [notes, setNotes] = useState("");

  // In production, fetch from database
  const submission = {
    id,
    prospectName: "John Smith",
    prospectEmail: "john@example.com",
    prospectPhone: "(555) 123-4567",
    formName: "Personal Auto Quote Request",
    status: "NEW",
    submittedAt: new Date().toISOString(),
    data: {
      first_name: "John",
      last_name: "Smith",
      email: "john@example.com",
      phone: "(555) 123-4567",
      address: "123 Main St",
      city: "Austin",
      state: "TX",
      zip: "78701",
      currently_insured: "yes",
      current_carrier: "State Insurance Co",
      vehicle_year: "2023",
      vehicle_make: "Toyota",
      vehicle_model: "Camry",
      vehicle_usage: "Commute",
      vehicle_annual_mileage: "12000",
      liability_limit: "100/300/100",
      comp_deductible: "$500",
      collision_deductible: "$500",
    } as Record<string, string>,
  };

  const statusConfig: Record<string, { label: string; color: string }> = {
    NEW: { label: "New", color: "bg-blue-100 text-blue-800" },
    REVIEWED: { label: "Reviewed", color: "bg-yellow-100 text-yellow-800" },
    CONVERTED: { label: "Converted", color: "bg-green-100 text-green-800" },
  };

  const status = statusConfig[submission.status];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/submissions">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{submission.prospectName}</h1>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${status.color}`}>
                {status.label}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Submitted via {submission.formName} &middot;{" "}
              {new Date(submission.submittedAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <CheckCircle2 className="h-4 w-4 mr-1" />
            Mark Reviewed
          </Button>
          <Button variant="outline" size="sm">
            <UserPlus className="h-4 w-4 mr-1" />
            Convert to Prospect
          </Button>
          <Link href={`/acord/new?submissionId=${id}`}>
            <Button size="sm">
              <FileCheck className="h-4 w-4 mr-1" />
              Generate ACORD
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content - Submission Data */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Submission Data</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {Object.entries(submission.data).map(([key, value]) => {
                  const label = key
                    .replace(/_/g, " ")
                    .replace(/\b\w/g, (l) => l.toUpperCase());
                  return (
                    <div key={key} className="grid grid-cols-3 gap-4 py-2 border-b border-gray-50 last:border-0">
                      <span className="text-sm font-medium text-gray-500">{label}</span>
                      <span className="text-sm text-gray-900 col-span-2">{value || "--"}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contact Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-gray-400" />
                <a href={`mailto:${submission.prospectEmail}`} className="text-amber-600 hover:underline">
                  {submission.prospectEmail}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-gray-700">{submission.prospectPhone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-700">
                  {submission.data.city}, {submission.data.state} {submission.data.zip}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 h-2 w-2 rounded-full bg-blue-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Submitted</p>
                    <p className="text-xs text-gray-500">
                      {new Date(submission.submittedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <StickyNote className="h-4 w-4" />
                Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Add internal notes about this submission..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
              />
              <Button variant="outline" size="sm" className="mt-2 w-full">
                Save Notes
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
