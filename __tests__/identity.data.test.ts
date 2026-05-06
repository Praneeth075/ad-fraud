import {
  verificationHistory,
  userStatusDistribution,
  verificationSuccessRate,
  identityStats,
} from "@/data/identity";

describe("identity data", () => {
  describe("verificationHistory", () => {
    it("has at least one record", () => {
      expect(verificationHistory.length).toBeGreaterThan(0);
    });

    it("every record has required fields", () => {
      verificationHistory.forEach((r) => {
        expect(r).toHaveProperty("id");
        expect(r).toHaveProperty("date");
        expect(r).toHaveProperty("userIdPhone");
        expect(r).toHaveProperty("verificationType");
        expect(r).toHaveProperty("status");
        expect(["Verified", "Pending", "Failed"]).toContain(r.status);
      });
    });

    it("all IDs are unique", () => {
      const ids = verificationHistory.map((r) => r.id);
      const unique = new Set(ids);
      expect(unique.size).toBe(ids.length);
    });
  });

  describe("userStatusDistribution", () => {
    it("percentages sum to 100", () => {
      const total = userStatusDistribution.reduce((sum, s) => sum + s.value, 0);
      expect(total).toBe(100);
    });

    it("contains Verified, Pending, and Failed", () => {
      const names = userStatusDistribution.map((s) => s.name);
      expect(names).toContain("Verified");
      expect(names).toContain("Pending");
      expect(names).toContain("Failed");
    });

    it("each entry has a valid hex color", () => {
      userStatusDistribution.forEach((s) => {
        expect(s.color).toMatch(/^#[0-9a-f]{6}$/i);
      });
    });
  });

  describe("verificationSuccessRate", () => {
    it("has data points", () => {
      expect(verificationSuccessRate.length).toBeGreaterThan(0);
    });

    it("all rates are between 0 and 100", () => {
      verificationSuccessRate.forEach((d) => {
        expect(d.rate).toBeGreaterThanOrEqual(0);
        expect(d.rate).toBeLessThanOrEqual(100);
      });
    });
  });

  describe("identityStats", () => {
    it("totalUsers is a positive integer", () => {
      expect(identityStats.totalUsers).toBeGreaterThan(0);
      expect(Number.isInteger(identityStats.totalUsers)).toBe(true);
    });

    it("verifiedToday + failedToday <= totalUsers", () => {
      expect(
        identityStats.verifiedToday + identityStats.failedToday
      ).toBeLessThanOrEqual(identityStats.totalUsers);
    });
  });
});
