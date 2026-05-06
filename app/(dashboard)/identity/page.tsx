"use client";

import * as React from "react";
import { format } from "date-fns";
import { Clock } from "lucide-react";
import { identityStats } from "@/data/identity";
import { StatCard } from "@/components/shared/StatCard";
import { ScanPanel } from "@/components/identity/ScanPanel";
import { ScanResultsPanel } from "@/components/identity/ScanResultsPanel";
import { VerificationSuccessChart } from "@/components/identity/VerificationSuccessChart";
import { UserStatusChart } from "@/components/identity/UserStatusChart";
import { VerificationHistoryTable } from "@/components/identity/VerificationHistoryTable";

export default function IdentityDashboardPage() {
  // Live clock — updates every minute
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-4">
      {/* ── Page header with live date/time ── */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-xl font-semibold">
            Identity Verification &amp; User Dashboard
          </h1>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Manage and monitor user identity verification workflows
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5 text-green-400" />
          <span className="font-medium text-foreground">
            {format(now, "EEEE, MMMM d, yyyy")}
          </span>
          <span>·</span>
          <span className="font-mono text-green-400">{format(now, "HH:mm")}</span>
          <span className="ml-1 inline-flex size-1.5 animate-pulse rounded-full bg-green-400" />
        </div>
      </div>

      {/* KPI Cards — all labelled "Today" */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          title="Total Users"
          value={identityStats.totalUsers.toLocaleString()}
          subtitle={`as of ${identityStats.reportDate}`}
        />
        <StatCard
          title="Verified Today"
          value={identityStats.verifiedToday}
          subtitle={identityStats.reportDate}
          valueClassName="text-green-500"
        />
        <StatCard
          title="Pending Review"
          value={identityStats.pendingReview}
          subtitle="requires action"
          valueClassName="text-amber-500"
        />
        <StatCard
          title="Failed Today"
          value={identityStats.failedToday}
          subtitle={identityStats.reportDate}
          valueClassName="text-red-500"
        />
      </div>

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Left: Scan + charts + history */}
        <div className="space-y-4 xl:col-span-2">
          <ScanPanel />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <VerificationSuccessChart />
            <UserStatusChart />
          </div>

          <VerificationHistoryTable />
        </div>

        {/* Right: Scan results */}
        <div className="xl:col-span-1">
          <ScanResultsPanel />
        </div>
      </div>
    </div>
  );
}
