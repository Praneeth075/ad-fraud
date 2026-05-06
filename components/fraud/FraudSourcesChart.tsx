"use client";

import * as React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

// Colors matching the screenshot exactly: blue, green, teal, orange, red
const pieData = [
  { name: "Source A", value: 28, color: "#3b82f6" }, // blue   — largest slice
  { name: "Source B", value: 24, color: "#22c55e" }, // green
  { name: "Source C", value: 19, color: "#06b6d4" }, // cyan
  { name: "Source D", value: 16, color: "#f97316" }, // orange
  { name: "Source E", value: 13, color: "#ef4444" }, // red    — smallest slice
];

const chartConfig: ChartConfig = Object.fromEntries(
  pieData.map((d) => [d.name, { label: d.name, color: d.color }])
);

// Custom label showing percentage inside each slice
function renderCustomLabel({
  cx, cy, midAngle, innerRadius, outerRadius, percent,
}: {
  cx?: number; cy?: number; midAngle?: number;
  innerRadius?: number; outerRadius?: number; percent?: number;
}) {
  if (cx == null || cy == null || midAngle == null ||
      innerRadius == null || outerRadius == null || percent == null) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x} y={y}
      fill="#fff"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={10}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

export function FraudSourcesChart() {
  return (
    <Card className="bg-card">
      <CardHeader className="border-b border-border pb-3">
        <CardTitle className="text-sm">Top 5 Fraudulent Sources</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex items-center gap-2">
          {/* Pie */}
          <ChartContainer
            config={chartConfig}
            className="h-[180px] w-[180px] shrink-0"
          >
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={82}
                dataKey="value"
                nameKey="name"
                labelLine={false}
                label={renderCustomLabel}
                strokeWidth={2}
                stroke="rgba(0,0,0,0.3)"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ChartContainer>

          {/* Legend */}
          <ul className="space-y-2">
            {pieData.map((item) => (
              <li key={item.name} className="flex items-center gap-2">
                <span
                  className="inline-block size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-muted-foreground">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
