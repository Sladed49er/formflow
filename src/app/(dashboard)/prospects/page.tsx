import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { Users, Search, Download, Plus } from "lucide-react";

export default function ProspectsPage() {
  // In production, fetch from database
  const prospects: Array<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    source: string;
    submissionCount: number;
    acordFormCount: number;
    createdAt: string;
  }> = [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Prospects</h1>
          <p className="text-sm text-gray-500 mt-1">Contacts created from intake form submissions.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search prospects..." className="pl-10" />
        </div>
      </div>

      {prospects.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No prospects yet"
          description="Prospects are created when you convert intake form submissions. Start by sharing an intake form with a client."
          action={
            <Link href="/forms/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Intake Form
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submissions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ACORD Forms</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {prospects.map((prospect) => (
                <tr key={prospect.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    <Link href={`/prospects/${prospect.id}`} className="hover:text-amber-600">
                      {prospect.firstName} {prospect.lastName}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{prospect.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{prospect.phone}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{prospect.source}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{prospect.submissionCount}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{prospect.acordFormCount}</td>
                  <td className="px-6 py-4">
                    <Link href={`/prospects/${prospect.id}`}>
                      <Button variant="ghost" size="sm">View</Button>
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
