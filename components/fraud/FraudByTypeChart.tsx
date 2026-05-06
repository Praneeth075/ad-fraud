"use client";

import * as React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

// Each bar gets its own color matching the screenshot
const barData = [
  { type: "Bots",        value: 35_000, color: "#3b82f6" }, // blue
  { type: "Click Farm",  value: 28_000, color: "#22c55e" }, // green
  { type: "Geo",         value: 18_000, color: "#06b6d4" }, // cyan/teal
  { type: "Data Center", value: 14_000, color: "#f97316" }, // orange
  { type: "Hidden Ads",  value: 9_000,  color: "#ef4444" }, // red
];

const chartConfig: ChartConfig = {
  value: { label: "Incidents" },
};

export function FraudByTypeChart() {
  return (
    <Card className="bg-card">
      <CardHeader className="border-b border-border pb-3">
        <CardTitle className="text-sm">Fraud Distribution by Type</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <ChartContainer config={chartConfig} className="h-[190px] w-full">
          <BarChart
            data={barData}
            margin={{ top: 4, right: 8, left: -24, bottom: 0 }}
            barCategoryGap="30%"
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(255,255,255,0.06)"
            />
            <XAxis
              dataKey="type"
              tick={{ fontSize: 9, fill: "#94a3b8" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 9, fill: "#94a3b8" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
            />
            <ChartTooltip
              content={<ChartTooltipContent />}
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {barData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
