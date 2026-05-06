import * as React from "react";
import { cn } from "@/lib/utils";

type Status = "Blocked" | "Flagged" | "Allowed" | "Verified" | "Pending" | "Failed" | "Active" | "Inactive";

const statusStyles: Record<Status, string> = {
  Blocked: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Flagged: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Allowed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Verified: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Failed: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Active: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Inactive: "bg-muted text-muted-foreground",
};

type StatusBadgeProps = {
  status: Status;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        statusStyles[status],
        className
      )}
    >
      {status}
    </span>
  );
}
