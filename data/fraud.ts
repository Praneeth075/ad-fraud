// ─── Ad Fraud Mock Data ───────────────────────────────────────────────────────
// All dates are generated dynamically relative to today so the dashboard
// always shows current / up-to-date data.

import { format, subDays, subHours, subMinutes } from "date-fns";

const today = new Date();

// ── KPIs ──────────────────────────────────────────────────────────────────────
export const fraudKPIs = {
  overallFraudRate: 8.4,
  fraudRateDelta: -0.5,
  totalTraffic: 1_245_678,
  validTraffic: 1_141_010,
  invalidTraffic: 104_668,
  revenueSaved: 3_240,
  reportDate: format(today, "MMM d, yyyy"),   // e.g. "May 6, 2026"
  reportTime: format(today, "HH:mm"),          // e.g. "14:32"
};

// ── Trend — last 30 days, one point every 2 days ──────────────────────────────
export const fraudTrendData = Array.from({ length: 15 }, (_, i) => {
  const date = subDays(today, 28 - i * 2);
  // Simulate a realistic IVT curve with some randomness seeded by index
  const base = 8 + Math.sin(i * 0.7) * 6;
  const ivt = Math.max(2, Math.round(base + (i % 3) * 2));
  const secondary = Math.max(5, Math.round(base * 1.8 + (i % 4) * 3));
  return {
    date: format(date, "MMM d"),
    ivt,
    secondary,
  };
});

// ── Fraud by type ─────────────────────────────────────────────────────────────
export const fraudByTypeData = [
  { type: "Bots",        value: 35_000, color: "#3b82f6" },
  { type: "Click Farm",  value: 28_000, color: "#22c55e" },
  { type: "Geo",         value: 18_000, color: "#06b6d4" },
  { type: "Data Center", value: 14_000, color: "#f97316" },
  { type: "Hidden Ads",  value: 9_000,  color: "#ef4444" },
];

// ── Fraud sources ─────────────────────────────────────────────────────────────
export const fraudSourcesData = [
  { name: "Source A", value: 28, color: "#3b82f6" },
  { name: "Source B", value: 24, color: "#22c55e" },
  { name: "Source C", value: 19, color: "#06b6d4" },
  { name: "Source D", value: 16, color: "#f97316" },
  { name: "Source E", value: 13, color: "#ef4444" },
];

// ── Incident type ─────────────────────────────────────────────────────────────
export type FraudIncident = {
  timestamp: string;
  campaignId: string;
  eventId: string;
  sourceId: string;
  trafficType: string;
  fraudReason: string;
  location: string;
  ipAddress: string;
  action: "Blocked" | "Flagged" | "Allowed";
};

// ── Recent incidents — timestamps relative to right now ───────────────────────
export const recentFraudIncidents: FraudIncident[] = [
  {
    timestamp: format(subMinutes(today, 3),  "MMM d HH:mm:ss"),
    campaignId: "C_7812", eventId: "E_98234", sourceId: "S_451 (DSP X)",
    trafficType: "Click",      fraudReason: "High IVT",    location: "NY, USA",      ipAddress: "192.0.2.14",   action: "Blocked",
  },
  {
    timestamp: format(subMinutes(today, 7),  "MMM d HH:mm:ss"),
    campaignId: "C_7812", eventId: "E_88234", sourceId: "S_451 (DSP X)",
    trafficType: "Click",      fraudReason: "High IVT",    location: "NY, USA",      ipAddress: "192.0.2.14",   action: "Blocked",
  },
  {
    timestamp: format(subMinutes(today, 12), "MMM d HH:mm:ss"),
    campaignId: "C_7812", eventId: "E_98235", sourceId: "S_451 (DSP X)",
    trafficType: "Click",      fraudReason: "High IVT",    location: "NY, USA",      ipAddress: "192.0.2.14",   action: "Blocked",
  },
  {
    timestamp: format(subMinutes(today, 18), "MMM d HH:mm:ss"),
    campaignId: "C_7812", eventId: "E_99234", sourceId: "S_451 (DSP X)",
    trafficType: "Click",      fraudReason: "High IVT",    location: "NY, USA",      ipAddress: "192.0.2.14",   action: "Flagged",
  },
  {
    timestamp: format(subMinutes(today, 25), "MMM d HH:mm:ss"),
    campaignId: "C_7812", eventId: "E_88235", sourceId: "S_451 (DSP X)",
    trafficType: "Click",      fraudReason: "High IVT",    location: "NY, USA",      ipAddress: "192.0.2.14",   action: "Blocked",
  },
  {
    timestamp: format(subMinutes(today, 34), "MMM d HH:mm:ss"),
    campaignId: "C_6543", eventId: "E_77123", sourceId: "S_312 (DSP Y)",
    trafficType: "Impression",  fraudReason: "Bot Traffic", location: "CA, USA",      ipAddress: "198.51.100.5", action: "Blocked",
  },
  {
    timestamp: format(subHours(today, 1),    "MMM d HH:mm:ss"),
    campaignId: "C_9021", eventId: "E_55678", sourceId: "S_789 (DSP Z)",
    trafficType: "Click",      fraudReason: "Geo Fraud",   location: "Shanghai, CN", ipAddress: "203.0.113.42", action: "Flagged",
  },
  {
    timestamp: format(subHours(today, 2),    "MMM d HH:mm:ss"),
    campaignId: "C_4411", eventId: "E_33456", sourceId: "S_100 (DSP A)",
    trafficType: "View",       fraudReason: "Hidden Ads",  location: "London, UK",   ipAddress: "192.0.2.99",   action: "Allowed",
  },
];

// ── Hotspots ──────────────────────────────────────────────────────────────────
export const fraudHotspots = [
  { country: "USA",    lat: 38,   lng: -97,  intensity: 85, color: "#f97316" },
  { country: "Russia", lat: 62,   lng: 100,  intensity: 72, color: "#ef4444" },
  { country: "China",  lat: 35,   lng: 105,  intensity: 68, color: "#ef4444" },
  { country: "Brazil", lat: -10,  lng: -53,  intensity: 45, color: "#f97316" },
  { country: "India",  lat: 22,   lng: 80,   intensity: 40, color: "#f97316" },
  { country: "UK",     lat: 54,   lng: -2,   intensity: 30, color: "#eab308" },
];

// ── Filter options ────────────────────────────────────────────────────────────
export const campaignOptions   = ["All Campaigns", "Holiday Boost", "App Installs", "Web Traffic"];
export const trafficSourceOptions = ["All", "DSPs", "Ad Networks", "Direct"];
export const fraudTypeOptions  = ["All", "IVT", "Bots", "Click Farming", "Geo Fraud"];
export const regionOptions     = ["Global", "North America", "Europe", "Asia", "LATAM"];
