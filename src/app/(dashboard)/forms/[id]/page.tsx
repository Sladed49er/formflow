"use client";

import { use } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import {
  ArrowLeft,
  Copy,
  ExternalLink,
  Pencil,
  Inbox,
  BarChart3,
  Link as LinkIcon,
  QrCode,
  Pause,
  Play,
} from "lucide-react";

export default function FormDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  // In production, fetch from database
  const form = {
    id,
    name: "Personal Auto Quote Request",
    templateType: "PERSONAL_AUTO",
    shareToken: "abc12xyz",
    status: "ACTIVE" as const,
    responseCount: 0,
    createdAt: new Date().toISOString(),
    welcomeMessage: "Let's get you a great auto insurance quote.",
    thankYouMessage: "Thanks! We'll be in touch shortly.",
  };

  const appUrl = typeof window !== "undefined" ? window.location.origin : "";
  const shareUrl = `${appUrl}/f/${form.shareToken}`;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/forms">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">{form.name}</h1>
              <Badge variant={form.status === "ACTIVE" ? "success" : "warning"}>
                {form.status}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {form.templateType.replace(/_/g, " ")} template
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            {form.status === "ACTIVE" ? (
              <>
                <Pause className="h-4 w-4 mr-1" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-1" />
                Activate
              </>
            )}
          </Button>
          <Link href={`/forms/${id}/edit`}>
            <Button variant="outline" size="sm">
              <Pencil className="h-4 w-4 mr-1" />
              Edit
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Responses" value={form.responseCount} icon={Inbox} />
        <StatCard title="This Week" value={0} icon={BarChart3} />
        <StatCard title="Conversion Rate" value="--" icon={BarChart3} description="Reviewed to converted" />
      </div>

      {/* Share Link */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LinkIcon className="h-5 w-5 text-amber-500" />
            Share Link
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <div className="flex-1 rounded-lg bg-gray-50 border border-gray-200 px-4 py-3 font-mono text-sm text-gray-700 select-all">
              {shareUrl}
            </div>
            <Button
              variant="outline"
              onClick={() => navigator.clipboard.writeText(shareUrl)}
            >
              <Copy className="h-4 w-4 mr-2" />
              Copy
            </Button>
            <Link href={`/f/${form.shareToken}`} target="_blank">
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                Preview
              </Button>
            </Link>
          </div>
          <div className="mt-4 flex items-center gap-6">
            <div className="text-center">
              <div className="h-24 w-24 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                <QrCode className="h-12 w-12 text-gray-400" />
              </div>
              <p className="text-xs text-gray-500 mt-2">QR Code</p>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Sharing Options</h4>
              <ul className="space-y-1 text-sm text-gray-500">
                <li>Send the link via email or text to prospects</li>
                <li>Embed on your website with an iframe</li>
                <li>Print the QR code for in-office use</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Submissions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Submissions</CardTitle>
            <Link href={`/submissions?formId=${id}`}>
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-400">
            <Inbox className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No submissions yet. Share the link to start collecting responses.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
