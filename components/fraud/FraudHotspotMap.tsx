"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Hotspot data with intensity-based sizing and color
const hotspots = [
  { country: "USA",    lat: 38,   lng: -97,   intensity: 85, color: "#f97316" },
  { country: "Russia", lat: 62,   lng: 100,   intensity: 72, color: "#ef4444" },
  { country: "China",  lat: 35,   lng: 105,   intensity: 68, color: "#ef4444" },
  { country: "Brazil", lat: -10,  lng: -53,   intensity: 45, color: "#f97316" },
  { country: "India",  lat: 22,   lng: 80,    intensity: 40, color: "#f97316" },
  { country: "UK",     lat: 54,   lng: -2,    intensity: 30, color: "#eab308" },
];

// Convert lat/lng → percentage position on the map container
function toPos(lat: number, lng: number) {
  const x = ((lng + 180) / 360) * 100;
  const y = ((90 - lat) / 180) * 100;
  return { x, y };
}

export function FraudHotspotMap() {
  return (
    <Card className="bg-card">
      <CardHeader className="border-b border-border pb-3">
        <CardTitle className="text-sm">Fraud Hotspots by Country</CardTitle>
        <p className="text-[10px] text-muted-foreground">World Map</p>
      </CardHeader>
      <CardContent className="pt-3">
        {/* Map container — dark navy background like the screenshot */}
        <div
          className="relative h-[190px] w-full overflow-hidden rounded-lg"
          style={{ background: "#0d1b2e" }}
        >
          {/* ── SVG world map (simplified but recognisable continent shapes) ── */}
          <svg
            viewBox="0 0 1000 500"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Ocean fill */}
            <rect width="1000" height="500" fill="#0d1b2e" />

            {/* ── Continents ── */}
            {/* North America */}
            <path
              d="M 95 60 L 175 45 L 210 55 L 230 80 L 225 110 L 210 140
                 L 195 165 L 175 185 L 155 195 L 135 200 L 115 190
                 L 100 170 L 90 145 L 85 115 L 88 85 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Central America */}
            <path
              d="M 155 195 L 175 185 L 185 200 L 175 215 L 160 210 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* South America */}
            <path
              d="M 175 215 L 205 210 L 230 225 L 245 260 L 250 300
                 L 240 340 L 220 370 L 195 375 L 170 360 L 155 330
                 L 150 295 L 155 260 L 165 235 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Greenland */}
            <path
              d="M 195 20 L 230 15 L 250 30 L 245 55 L 220 60 L 200 50 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Europe */}
            <path
              d="M 440 55 L 480 45 L 510 50 L 525 65 L 520 85
                 L 505 100 L 490 110 L 470 115 L 450 108 L 438 90 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Scandinavia */}
            <path
              d="M 460 30 L 480 25 L 495 35 L 490 55 L 470 60 L 455 50 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Africa */}
            <path
              d="M 450 120 L 490 115 L 520 125 L 535 155 L 540 195
                 L 535 240 L 520 280 L 500 310 L 475 320 L 450 310
                 L 430 280 L 420 245 L 418 205 L 425 165 L 438 135 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Middle East */}
            <path
              d="M 530 90 L 570 85 L 590 100 L 585 125 L 560 130 L 535 120 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Russia / Central Asia */}
            <path
              d="M 510 30 L 650 20 L 760 30 L 800 50 L 810 75
                 L 790 95 L 750 100 L 700 95 L 650 90 L 600 85
                 L 560 80 L 530 70 L 515 55 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* India */}
            <path
              d="M 620 110 L 650 105 L 670 120 L 675 150 L 660 175
                 L 640 185 L 620 175 L 610 155 L 612 130 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* China / East Asia */}
            <path
              d="M 680 60 L 760 55 L 800 65 L 820 85 L 815 110
                 L 790 125 L 755 130 L 720 125 L 690 115 L 675 95 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Japan */}
            <path
              d="M 820 70 L 835 65 L 845 80 L 838 95 L 822 90 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Southeast Asia */}
            <path
              d="M 730 140 L 770 135 L 790 150 L 785 170 L 760 175 L 735 165 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
            {/* Australia */}
            <path
              d="M 760 290 L 820 280 L 860 295 L 875 325 L 865 355
                 L 840 370 L 800 368 L 770 350 L 755 320 Z"
              fill="#1e3a5f"
              stroke="#2a4f7a"
              strokeWidth="1"
            />
          </svg>

          {/* ── Hotspot blobs ── */}
          {hotspots.map((spot) => {
            const { x, y } = toPos(spot.lat, spot.lng);
            const size = Math.round((spot.intensity / 100) * 28 + 10);
            return (
              <div
                key={spot.country}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
                title={`${spot.country}: ${spot.intensity}% intensity`}
              >
                {/* Outer glow ring */}
                <div
                  className="absolute -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full opacity-30"
                  style={{
                    width: size * 1.6,
                    height: size * 1.6,
                    backgroundColor: spot.color,
                    left: "50%",
                    top: "50%",
                  }}
                />
                {/* Core blob */}
                <div
                  className="relative rounded-full opacity-85"
                  style={{
                    width: size,
                    height: size,
                    backgroundColor: spot.color,
                    boxShadow: `0 0 ${size / 2}px ${spot.color}80`,
                  }}
                />
                {/* Country label */}
                <span
                  className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-semibold text-white"
                  style={{ top: size + 2 }}
                >
                  {spot.country}
                </span>
              </div>
            );
          })}

          {/* Intensity legend */}
          <div className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded bg-black/40 px-2 py-1">
            <span className="text-[8px] text-slate-400">Low</span>
            <div className="h-1.5 w-12 rounded-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600" />
            <span className="text-[8px] text-slate-400">High</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
