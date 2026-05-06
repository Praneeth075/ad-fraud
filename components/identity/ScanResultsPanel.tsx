"use client";

import * as React from "react";
import { Phone, CheckCircle2, Edit, RefreshCw, FileText, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { scanResults } from "@/data/identity";

export function ScanResultsPanel() {
  return (
    <Card>
      <CardHeader className="border-b border-border pb-3">
        <CardTitle className="text-sm">Scan Results</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {/* Phone Number Scan */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Phone Number Scan
          </p>
          <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
            <div className="flex items-center gap-2">
              <Phone className="size-3.5 text-muted-foreground" />
              <span className="text-sm font-medium">{scanResults.phoneNumber}</span>
            </div>
            <div className="flex items-center gap-1">
              <button aria-label="Edit phone" className="rounded p-1 hover:bg-muted">
                <Edit className="size-3 text-muted-foreground" />
              </button>
              <button aria-label="Refresh" className="rounded p-1 hover:bg-muted">
                <RefreshCw className="size-3 text-muted-foreground" />
              </button>
            </div>
          </div>
          {scanResults.phoneVerified && (
            <div className="mt-1 flex items-center gap-1 px-1 text-xs text-green-600">
              <CheckCircle2 className="size-3" />
              Verified
            </div>
          )}
        </div>

        {/* ID Document Scan */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            ID Document Scan
          </p>
          <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-3 py-2">
            <div className="flex size-10 items-center justify-center rounded bg-muted">
              <FileText className="size-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xs font-medium">Analyzing Document...</p>
              <p className="text-xs text-muted-foreground">Extracting Details...</p>
            </div>
          </div>
        </div>

        {/* Face Match */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Face Match
            </p>
            <span className="text-xs text-amber-600">Comparing...</span>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-3 py-2">
            <div className="flex size-12 items-center justify-center rounded border-2 border-dashed border-border bg-background">
              <User className="size-6 text-muted-foreground" />
            </div>
            <div className="flex size-12 items-center justify-center rounded border border-border bg-muted">
              <User className="size-6 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">
              User&apos;s photo from document
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
