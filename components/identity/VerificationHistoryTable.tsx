"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { verificationHistory } from "@/data/identity";

export function VerificationHistoryTable() {
  return (
    <Card>
      <CardHeader className="border-b border-border pb-3">
        <CardTitle className="text-sm">Verification History</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                {["Date", "User ID/Phone", "Verification Type", "Status", "Actions"].map(
                  (col) => (
                    <th
                      key={col}
                      className="whitespace-nowrap px-3 py-2 text-left font-medium text-muted-foreground"
                    >
                      {col}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {verificationHistory.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-border/50 transition-colors hover:bg-muted/30"
                >
                  <td className="whitespace-nowrap px-3 py-2 text-muted-foreground">
                    {record.date}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono">
                    {record.userIdPhone}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {record.verificationType}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    <Button variant="link" size="xs" className="h-auto p-0 text-xs">
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
