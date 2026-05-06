"use client";

import { useMemo } from "react";
import { userStatusDistribution, verificationSuccessRate } from "@/data/identity";
import type { ChartConfig } from "@/components/ui/chart";

// Fraud trend & bar/pie charts now own their data + config inline for full
// colour control. This hook only serves the identity charts.

export function useUserStatusChart() {
  const config: ChartConfig = useMemo(
    () =>
      Object.fromEntries(
        userStatusDistribution.map((s) => [
          s.name,
          { label: s.name, color: s.color },
        ])
      ),
    []
  );

  return { data: userStatusDistribution, config };
}

export function useVerificationRateChart() {
  const config: ChartConfig = useMemo(
    () => ({
      rate: {
        label: "Success Rate",
        color: "#06b6d4",
      },
    }),
    []
  );

  return { data: verificationSuccessRate, config };
}

// ── Legacy exports kept so existing tests don't break ────────────────────────
import { fraudTrendData, fraudByTypeData, fraudSourcesData } from "@/data/fraud";

export function useFraudTrendChart() {
  const config: ChartConfig = useMemo(
    () => ({
      ivt:       { label: "IVT %",  color: "#06b6d4" },
      secondary: { label: "Trend",  color: "#f97316" },
    }),
    []
  );
  return { data: fraudTrendData, config };
}

export function useFraudByTypeChart() {
  const config: ChartConfig = useMemo(
    () => ({ value: { label: "Incidents", color: "#3b82f6" } }),
    []
  );
  return { data: fraudByTypeData, config };
}

export function useFraudSourcesChart() {
  const config: ChartConfig = useMemo(
    () =>
      Object.fromEntries(
        fraudSourcesData.map((s) => [s.name, { label: s.name, color: s.color }])
      ),
    []
  );
  return { data: fraudSourcesData, config };
}
