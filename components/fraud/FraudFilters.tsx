"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarDays, SlidersHorizontal } from "lucide-react";
import type { DateRange } from "react-day-picker";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import {
  campaignOptions,
  trafficSourceOptions,
  fraudTypeOptions,
  regionOptions,
} from "@/data/fraud";
import type { FraudFilters } from "@/hooks/useFraudFilters";

// ─── Types ────────────────────────────────────────────────────────────────────

type FraudFiltersProps = {
  filters: FraudFilters;
  onUpdate: <K extends keyof FraudFilters>(key: K, value: FraudFilters[K]) => void;
  onReset: () => void;
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-border bg-background px-2 py-1.5 text-xs outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

// ─── Date Range Picker ────────────────────────────────────────────────────────

function DateRangePicker({
  value,
  onChange,
}: {
  value: DateRange | undefined;
  onChange: (range: DateRange | undefined) => void;
}) {
  const [open, setOpen] = React.useState(false);

  const label = React.useMemo(() => {
    if (value?.from && value?.to) {
      return `${format(value.from, "MMM d")} – ${format(value.to, "MMM d, yyyy")}`;
    }
    if (value?.from) {
      return format(value.from, "MMM d, yyyy");
    }
    return "Pick a range";
  }, [value]);

  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-muted-foreground">Date Range</label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className={cn(
              "flex w-full items-center gap-2 rounded-lg border border-border bg-background px-2 py-1.5 text-left text-xs transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring/30",
              !value && "text-muted-foreground"
            )}
          >
            <CalendarDays className="size-3.5 shrink-0 text-muted-foreground" />
            <span className="truncate">{label}</span>
          </button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0"
          align="start"
          sideOffset={6}
        >
          <Calendar
            mode="range"
            selected={value}
            onSelect={onChange}
            numberOfMonths={1}
            initialFocus
          />
          <div className="flex items-center justify-between border-t border-border px-3 py-2">
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                onChange(undefined);
                setOpen(false);
              }}
            >
              Clear
            </Button>
            <Button size="xs" onClick={() => setOpen(false)}>
              Apply
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

// ─── Main Panel ───────────────────────────────────────────────────────────────

export function FraudFiltersPanel({ filters, onUpdate, onReset }: FraudFiltersProps) {
  // Default date range = start of current month → today
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(() => {
    const now = new Date();
    return {
      from: new Date(now.getFullYear(), now.getMonth(), 1), // 1st of this month
      to: now,                                               // today
    };
  });

  const handleDateChange = (range: DateRange | undefined) => {
    setDateRange(range);
    if (range?.from && range?.to) {
      onUpdate(
        "dateRange",
        `${format(range.from, "MMM d")} – ${format(range.to, "MMM d, yyyy")}`
      );
    } else {
      onUpdate("dateRange", "This Month");
    }
  };

  const handleReset = () => {
    const now = new Date();
    setDateRange({ from: new Date(now.getFullYear(), now.getMonth(), 1), to: now });
    onReset();
  };

  return (
    <Card className="h-fit">
      <CardHeader className="border-b border-border pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-sm">
            <SlidersHorizontal className="size-4" />
            Filters
          </CardTitle>
          <Button variant="ghost" size="xs" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-4">
        <DateRangePicker value={dateRange} onChange={handleDateChange} />

        <FilterSelect
          label="Campaigns"
          value={filters.campaign}
          options={campaignOptions}
          onChange={(v) => onUpdate("campaign", v)}
        />

        <FilterSelect
          label="Traffic Sources"
          value={filters.trafficSource}
          options={trafficSourceOptions}
          onChange={(v) => onUpdate("trafficSource", v)}
        />

        <FilterSelect
          label="Fraud Types"
          value={filters.fraudType}
          options={fraudTypeOptions}
          onChange={(v) => onUpdate("fraudType", v)}
        />

        <FilterSelect
          label="Region"
          value={filters.region}
          options={regionOptions}
          onChange={(v) => onUpdate("region", v)}
        />
      </CardContent>
    </Card>
  );
}
