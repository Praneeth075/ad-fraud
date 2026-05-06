import { renderHook, act } from "@testing-library/react";
import { useFraudFilters } from "@/hooks/useFraudFilters";

describe("useFraudFilters", () => {
  it("initialises with default filter values", () => {
    const { result } = renderHook(() => useFraudFilters());
    expect(result.current.filters.campaign).toBe("All Campaigns");
    expect(result.current.filters.trafficSource).toBe("All");
    expect(result.current.filters.fraudType).toBe("All");
    expect(result.current.filters.region).toBe("Global");
  });

  it("updates a single filter without touching others", () => {
    const { result } = renderHook(() => useFraudFilters());
    act(() => {
      result.current.updateFilter("campaign", "Holiday Boost");
    });
    expect(result.current.filters.campaign).toBe("Holiday Boost");
    expect(result.current.filters.trafficSource).toBe("All");
  });

  it("resets all filters to defaults", () => {
    const { result } = renderHook(() => useFraudFilters());
    act(() => {
      result.current.updateFilter("campaign", "App Installs");
      result.current.updateFilter("region", "Europe");
    });
    act(() => {
      result.current.resetFilters();
    });
    expect(result.current.filters.campaign).toBe("All Campaigns");
    expect(result.current.filters.region).toBe("Global");
  });

  it("returns a non-empty list of filtered incidents", () => {
    const { result } = renderHook(() => useFraudFilters());
    expect(result.current.filteredIncidents.length).toBeGreaterThan(0);
  });
});
