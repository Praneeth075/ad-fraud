"use client";

import * as React from "react";
import { format } from "date-fns";
import { Clock } from "lucide-react";
import { fraudKPIs } from "@/data/fraud";
import { useFraudFilters } from "@/hooks/useFraudFilters";
import { StatCard } from "@/components/shared/StatCard";
import { FraudFiltersPanel } from "@/components/fraud/FraudFilters";
import { FraudTrendChart } from "@/components/fraud/FraudTrendChart";
import { FraudByTypeChart } from "@/components/fraud/FraudByTypeChart";
import { FraudSourcesChart } from "@/components/fraud/FraudSourcesChart";
import { FraudHotspotMap } from "@/components/fraud/FraudHotspotMap";
import { FraudIncidentsTable } from "@/components/fraud/FraudIncidentsTable";

export default function FraudDashboardPage() {
  const { filters, updateFilter, resetFilters, filteredIncidents } =
    useFraudFilters();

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
            Ad Fraud Detection Dashboard
          </h1>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Monitoring fraudulent ad traffic in real time
          </p>
        </div>
        {/* Live date + time badge */}
        <div className="flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5 text-green-400" />
          <span className="font-medium text-foreground">
            {format(now, "EEEE, MMMM d, yyyy")}
          </span>
          <span className="text-muted-foreground">·</span>
          <span className="font-mono text-green-400">{format(now, "HH:mm")}</span>
          <span className="ml-1 inline-flex size-1.5 animate-pulse rounded-full bg-green-400" />
        </div>
      </div>

      {/* ── Two-column layout: narrow filters | wide content ── */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">

        {/* ── LEFT: Filters panel ── */}
        <aside className="w-full shrink-0 lg:w-44 xl:w-48">
          <FraudFiltersPanel
            filters={filters}
            onUpdate={updateFilter}
            onReset={resetFilters}
          />
        </aside>

        {/* ── RIGHT: Dashboard content ── */}
        <div className="min-w-0 flex-1 space-y-4">

          {/* KPI row */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            <StatCard
              title="Overall Fraud Rate"
              value={`${fraudKPIs.overallFraudRate}%`}
              delta={fraudKPIs.fraudRateDelta}
              deltaLabel="vs last month"
            />
            <StatCard
              title="Total Traffic"
              value={fraudKPIs.totalTraffic.toLocaleString()}
              subtitle="clicks today"
            />
            <StatCard
              title="Valid Traffic"
              value={fraudKPIs.validTraffic.toLocaleString()}
              valueClassName="text-green-500"
            />
            <StatCard
              title="Invalid Traffic (IVT)"
              value={fraudKPIs.invalidTraffic.toLocaleString()}
              subtitle="clicks blocked"
              valueClassName="text-red-500"
            />
            <StatCard
              title="Revenue Saved"
              value={`$${fraudKPIs.revenueSaved.toLocaleString()}`}
              subtitle={`as of ${fraudKPIs.reportDate}`}
              valueClassName="text-green-500"
              className="col-span-2 sm:col-span-1"
            />
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <FraudTrendChart />
            <FraudByTypeChart />
            <FraudHotspotMap />
          </div>

          {/* Bottom row */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="md:col-span-1">
              <FraudSourcesChart />
            </div>
            <div className="md:col-span-2">
              <FraudIncidentsTable incidents={filteredIncidents} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
