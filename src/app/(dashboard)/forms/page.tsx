import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Plus, FileText, ExternalLink, Copy } from "lucide-react";

export default function FormsPage() {
  // In production, fetch from database
  const forms: Array<{
    id: string;
    name: string;
    templateType: string;
    shareToken: string;
    responseCount: number;
    status: "ACTIVE" | "PAUSED";
    createdAt: string;
  }> = [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Intake Forms</h1>
          <p className="text-sm text-gray-500 mt-1">Create and manage client intake forms.</p>
        </div>
        <Link href="/forms/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Form
          </Button>
        </Link>
      </div>

      {forms.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No intake forms yet"
          description="Create your first intake form to start collecting client information. Choose from pre-built templates or build a custom form."
          action={
            <Link href="/forms/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Form
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Form Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Responses</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Share Link</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {forms.map((form) => (
                <tr key={form.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <Link href={`/forms/${form.id}`} className="font-medium text-gray-900 hover:text-amber-600">
                      {form.name}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="secondary">{form.templateType.replace(/_/g, " ")}</Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{form.responseCount}</td>
                  <td className="px-6 py-4">
                    <Badge variant={form.status === "ACTIVE" ? "success" : "warning"}>
                      {form.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        /f/{form.shareToken}
                      </code>
                      <button className="text-gray-400 hover:text-gray-600 cursor-pointer">
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Link href={`/forms/${form.id}`}>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
