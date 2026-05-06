// __tests__/data/fraud.test.ts
import {
  fraudKPIs,
  fraudTrendData,
  fraudByTypeData,
  fraudSourcesData,
  recentFraudIncidents,
  fraudHotspots,
  campaignOptions,
  trafficSourceOptions,
  fraudTypeOptions,
  regionOptions,
} from "@/data/fraud";

describe("fraud data", () => {
  describe("fraudKPIs", () => {
    it("has a fraud rate between 0 and 100", () => {
      expect(fraudKPIs.overallFraudRate).toBeGreaterThan(0);
      expect(fraudKPIs.overallFraudRate).toBeLessThan(100);
    });

    it("valid + invalid traffic equals total traffic", () => {
      expect(fraudKPIs.validTraffic + fraudKPIs.invalidTraffic).toBe(
        fraudKPIs.totalTraffic
      );
    });

    it("revenue saved is a positive number", () => {
      expect(fraudKPIs.revenueSaved).toBeGreaterThan(0);
    });
  });

  describe("fraudTrendData", () => {
    it("has at least one data point", () => {
      expect(fraudTrendData.length).toBeGreaterThan(0);
    });

    it("every entry has a date and ivt value", () => {
      fraudTrendData.forEach((d) => {
        expect(d).toHaveProperty("date");
        expect(d).toHaveProperty("ivt");
        expect(typeof d.ivt).toBe("number");
      });
    });
  });

  describe("fraudByTypeData", () => {
    it("contains exactly 5 fraud types", () => {
      expect(fraudByTypeData).toHaveLength(5);
    });

    it("all values are positive", () => {
      fraudByTypeData.forEach((d) => {
        expect(d.value).toBeGreaterThan(0);
      });
    });
  });

  describe("fraudSourcesData", () => {
    it("percentages sum to 100", () => {
      const total = fraudSourcesData.reduce((sum, s) => sum + s.value, 0);
      expect(total).toBe(100);
    });

    it("each source has a valid hex color", () => {
      fraudSourcesData.forEach((s) => {
        expect(s.color).toMatch(/^#[0-9a-f]{6}$/i);
      });
    });
  });

  describe("recentFraudIncidents", () => {
    it("has at least one incident", () => {
      expect(recentFraudIncidents.length).toBeGreaterThan(0);
    });

    it("every incident has required fields", () => {
      recentFraudIncidents.forEach((inc) => {
        expect(inc).toHaveProperty("timestamp");
        expect(inc).toHaveProperty("campaignId");
        expect(inc).toHaveProperty("eventId");
        expect(inc).toHaveProperty("action");
        expect(["Blocked", "Flagged", "Allowed"]).toContain(inc.action);
      });
    });
  });

  describe("fraudHotspots", () => {
    it("all intensities are between 0 and 100", () => {
      fraudHotspots.forEach((h) => {
        expect(h.intensity).toBeGreaterThanOrEqual(0);
        expect(h.intensity).toBeLessThanOrEqual(100);
      });
    });

    it("lat/lng are within valid ranges", () => {
      fraudHotspots.forEach((h) => {
        expect(h.lat).toBeGreaterThanOrEqual(-90);
        expect(h.lat).toBeLessThanOrEqual(90);
        expect(h.lng).toBeGreaterThanOrEqual(-180);
        expect(h.lng).toBeLessThanOrEqual(180);
      });
    });
  });

  describe("filter options", () => {
    it("campaignOptions includes All Campaigns", () => {
      expect(campaignOptions).toContain("All Campaigns");
    });

    it("trafficSourceOptions includes All", () => {
      expect(trafficSourceOptions).toContain("All");
    });

    it("fraudTypeOptions includes All", () => {
      expect(fraudTypeOptions).toContain("All");
    });

    it("regionOptions includes Global", () => {
      expect(regionOptions).toContain("Global");
    });
  });
});
