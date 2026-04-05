import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/ui/empty-state";
import { FileCheck, Plus, Download } from "lucide-react";

export default function AcordFormsPage() {
  // In production, fetch from database
  const forms: Array<{
    id: string;
    formNumber: string;
    formName: string;
    prospectName: string;
    completionPct: number;
    status: "DRAFT" | "COMPLETED" | "EXPORTED";
    updatedAt: string;
  }> = [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ACORD Forms</h1>
          <p className="text-sm text-gray-500 mt-1">Generate and manage ACORD form documents.</p>
        </div>
        <Link href="/acord/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Generate ACORD Form
          </Button>
        </Link>
      </div>

      {forms.length === 0 ? (
        <EmptyState
          icon={FileCheck}
          title="No ACORD forms generated yet"
          description="Create an ACORD form from a submission or start from scratch. Auto-fill from intake data to save time."
          action={
            <Link href="/acord/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Generate First ACORD Form
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Form</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prospect</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Completion</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Updated</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {forms.map((form) => (
                <tr key={form.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <Link href={`/acord/${form.id}`} className="font-medium text-gray-900 hover:text-amber-600">
                      ACORD {form.formNumber}
                    </Link>
                    <p className="text-xs text-gray-500">{form.formName}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{form.prospectName || "--"}</td>
                  <td className="px-6 py-4 w-40">
                    <div className="flex items-center gap-2">
                      <Progress value={form.completionPct} className="flex-1" />
                      <span className="text-xs text-gray-500 w-8">{form.completionPct}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        form.status === "EXPORTED" ? "success" : form.status === "COMPLETED" ? "warning" : "secondary"
                      }
                    >
                      {form.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{form.updatedAt}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Link href={`/acord/${form.id}`}>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </Link>
                      {form.status !== "DRAFT" && (
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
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
