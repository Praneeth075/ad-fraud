"use client";

import { useState, useCallback, useMemo } from "react";
import {
  recentFraudIncidents,
  type FraudIncident,
} from "@/data/fraud";

export type FraudFilters = {
  campaign: string;
  trafficSource: string;
  fraudType: string;
  region: string;
  dateRange: string;
};

const DEFAULT_FILTERS: FraudFilters = {
  campaign: "All Campaigns",
  trafficSource: "All",
  fraudType: "All",
  region: "Global",
  dateRange: "This Month",
};

export function useFraudFilters() {
  const [filters, setFilters] = useState<FraudFilters>(DEFAULT_FILTERS);

  const updateFilter = useCallback(
    <K extends keyof FraudFilters>(key: K, value: FraudFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  // In a real app this would filter against an API; here we just return all mock data
  const filteredIncidents = useMemo<FraudIncident[]>(() => {
    return recentFraudIncidents;
  }, []);

  return { filters, updateFilter, resetFilters, filteredIncidents };
}
