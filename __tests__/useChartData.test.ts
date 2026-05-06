import { renderHook } from "@testing-library/react";
import {
  useFraudTrendChart,
  useFraudByTypeChart,
  useFraudSourcesChart,
  useUserStatusChart,
  useVerificationRateChart,
} from "@/hooks/useChartData";

describe("useChartData hooks", () => {
  it("useFraudTrendChart returns data and config", () => {
    const { result } = renderHook(() => useFraudTrendChart());
    expect(result.current.data.length).toBeGreaterThan(0);
    expect(result.current.config).toHaveProperty("ivt");
  });

  it("useFraudByTypeChart returns data and config", () => {
    const { result } = renderHook(() => useFraudByTypeChart());
    expect(result.current.data.length).toBeGreaterThan(0);
    expect(result.current.config).toHaveProperty("value");
  });

  it("useFraudSourcesChart config keys match data names", () => {
    const { result } = renderHook(() => useFraudSourcesChart());
    result.current.data.forEach((d) => {
      expect(result.current.config).toHaveProperty(d.name);
    });
  });

  it("useUserStatusChart config keys match data names", () => {
    const { result } = renderHook(() => useUserStatusChart());
    result.current.data.forEach((d) => {
      expect(result.current.config).toHaveProperty(d.name);
    });
  });

  it("useVerificationRateChart returns data and config", () => {
    const { result } = renderHook(() => useVerificationRateChart());
    expect(result.current.data.length).toBeGreaterThan(0);
    expect(result.current.config).toHaveProperty("rate");
  });
});
