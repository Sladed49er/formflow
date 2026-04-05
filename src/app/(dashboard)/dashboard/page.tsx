import { Inbox, FileText, Users, FileCheck, ArrowRight, Clock } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function DashboardPage() {
  // In production, these would come from the database
  const stats = {
    submissions: { total: 0, thisWeek: 0 },
    pendingReview: 0,
    activeForms: 0,
    prospects: 0,
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome to FormFlow. Here is your overview.</p>
        </div>
        <Link href="/forms/new">
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Create Form
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Submissions"
          value={stats.submissions.total}
          icon={Inbox}
          description={`${stats.submissions.thisWeek} this week`}
        />
        <StatCard
          title="Pending Review"
          value={stats.pendingReview}
          icon={Clock}
          description="Submissions to review"
        />
        <StatCard
          title="Active Forms"
          value={stats.activeForms}
          icon={FileText}
          description="Accepting submissions"
        />
        <StatCard
          title="Prospects"
          value={stats.prospects}
          icon={Users}
          description="Total contacts"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-lg bg-amber-50 p-2">
              <FileText className="h-5 w-5 text-amber-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Create Intake Form</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Build a branded intake form and share it with prospects.
          </p>
          <Link href="/forms/new">
            <Button variant="outline" size="sm" className="w-full">
              New Form
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-lg bg-amber-50 p-2">
              <FileCheck className="h-5 w-5 text-amber-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Generate ACORD Form</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Create an ACORD form manually or from a submission.
          </p>
          <Link href="/acord/new">
            <Button variant="outline" size="sm" className="w-full">
              New ACORD Form
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-lg bg-amber-50 p-2">
              <Users className="h-5 w-5 text-amber-600" />
            </div>
            <h3 className="font-semibold text-gray-900">View Prospects</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Manage your prospect list and generate forms.
          </p>
          <Link href="/prospects">
            <Button variant="outline" size="sm" className="w-full">
              Prospects
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Recent Submissions */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between p-6 pb-4">
          <h3 className="font-semibold text-gray-900">Recent Submissions</h3>
          <Link href="/submissions" className="text-sm text-amber-600 hover:text-amber-700 font-medium">
            View all
          </Link>
        </div>
        <div className="px-6 pb-6">
          <div className="text-center py-12 text-gray-400">
            <Inbox className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No submissions yet. Create a form and share it with prospects!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
