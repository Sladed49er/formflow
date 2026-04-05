"use client";

import { use } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  FileCheck,
  Inbox,
  Download,
  FileText,
} from "lucide-react";

export default function ProspectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  // In production, fetch from database
  const prospect = {
    id,
    firstName: "John",
    lastName: "Smith",
    email: "john@example.com",
    phone: "(555) 123-4567",
    address: "123 Main St",
    city: "Austin",
    state: "TX",
    zip: "78701",
    source: "Personal Auto Quote Request",
    createdAt: new Date().toISOString(),
    submissions: [] as Array<{ id: string; formName: string; status: string; submittedAt: string }>,
    acordForms: [] as Array<{ id: string; formNumber: string; status: string; completionPct: number }>,
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/prospects">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {prospect.firstName} {prospect.lastName}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Source: {prospect.source} &middot; Added{" "}
              {new Date(prospect.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Link href={`/acord/new?prospectId=${id}`}>
            <Button size="sm">
              <FileCheck className="h-4 w-4 mr-2" />
              Generate ACORD Form
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Contact Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold">
                {prospect.firstName[0]}{prospect.lastName[0]}
              </div>
              <div>
                <p className="font-medium text-gray-900">
                  {prospect.firstName} {prospect.lastName}
                </p>
              </div>
            </div>
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-gray-400" />
                <a href={`mailto:${prospect.email}`} className="text-amber-600 hover:underline">
                  {prospect.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-gray-700">{prospect.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-700">
                  {prospect.address}, {prospect.city}, {prospect.state} {prospect.zip}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submissions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Inbox className="h-4 w-4" />
                Submissions
              </CardTitle>
              <Badge variant="secondary">{prospect.submissions.length}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {prospect.submissions.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No submissions linked to this prospect.</p>
            ) : (
              <div className="space-y-2">
                {prospect.submissions.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/submissions/${sub.id}`}
                    className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-900">{sub.formName}</p>
                      <p className="text-xs text-gray-500">{sub.submittedAt}</p>
                    </div>
                    <Badge variant={sub.status === "CONVERTED" ? "success" : sub.status === "REVIEWED" ? "warning" : "default"}>
                      {sub.status}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* ACORD Forms */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Generated ACORD Forms
            </CardTitle>
            <Link href={`/acord/new?prospectId=${id}`}>
              <Button variant="outline" size="sm">
                Generate New
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {prospect.acordForms.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">No ACORD forms generated yet.</p>
          ) : (
            <div className="space-y-2">
              {prospect.acordForms.map((form) => (
                <Link
                  key={form.id}
                  href={`/acord/${form.id}`}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">ACORD {form.formNumber}</p>
                    <p className="text-xs text-gray-500">{form.completionPct}% complete</p>
                  </div>
                  <Badge variant={form.status === "EXPORTED" ? "success" : form.status === "COMPLETED" ? "warning" : "secondary"}>
                    {form.status}
                  </Badge>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
