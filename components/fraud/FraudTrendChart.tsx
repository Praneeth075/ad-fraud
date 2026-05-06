"use client";

import * as React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { fraudTrendData, fraudKPIs } from "@/data/fraud";

const chartConfig: ChartConfig = {
  ivt:       { label: "IVT %",  color: "#06b6d4" },
  secondary: { label: "Trend",  color: "#f97316" },
};

export function FraudTrendChart() {
  return (
    <Card className="bg-card">
      <CardHeader className="border-b border-border pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm">Ad Fraud Trend (Daily)</CardTitle>
          {/* Live "as of today" badge */}
          <span className="rounded-full bg-green-500/15 px-2 py-0.5 text-[10px] font-medium text-green-400">
            Live · {fraudKPIs.reportDate}
          </span>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <ChartContainer config={chartConfig} className="h-[190px] w-full">
          <AreaChart
            data={fraudTrendData}
            margin={{ top: 4, right: 8, left: -24, bottom: 0 }}
          >
            <defs>
              <linearGradient id="ivtGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#06b6d4" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="secGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#f97316" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0.02} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="rgba(255,255,255,0.06)"
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 9, fill: "#94a3b8" }}
              tickLine={false}
              axisLine={false}
              interval={2}
            />
            <YAxis
              tick={{ fontSize: 9, fill: "#94a3b8" }}
              tickLine={false}
              axisLine={false}
            />
            <ChartTooltip content={<ChartTooltipContent />} />

            <Area
              type="monotone"
              dataKey="ivt"
              stroke="#06b6d4"
              strokeWidth={2}
              fill="url(#ivtGradient)"
              dot={false}
              activeDot={{ r: 4, fill: "#06b6d4" }}
            />
            <Area
              type="monotone"
              dataKey="secondary"
              stroke="#f97316"
              strokeWidth={2}
              fill="url(#secGradient)"
              dot={false}
              activeDot={{ r: 4, fill: "#f97316" }}
            />
          </AreaChart>
        </ChartContainer>

        <div className="mt-1 flex items-center justify-between px-1">
          <p className="text-[10px] text-muted-foreground">IVT %</p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <span className="inline-block h-0.5 w-4 rounded bg-[#06b6d4]" />
              IVT
            </span>
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <span className="inline-block h-0.5 w-4 rounded bg-[#f97316]" />
              Trend
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
