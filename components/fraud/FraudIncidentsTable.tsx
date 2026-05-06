"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/StatusBadge";
import type { FraudIncident } from "@/data/fraud";

type FraudIncidentsTableProps = {
  incidents: FraudIncident[];
};

export function FraudIncidentsTable({ incidents }: FraudIncidentsTableProps) {
  return (
    <Card>
      <CardHeader className="border-b border-border pb-3">
        <CardTitle className="text-sm">Recent Fraud Incidents</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                {[
                  "Timestamp",
                  "Campaign ID",
                  "Event ID",
                  "Source ID",
                  "Traffic Type",
                  "Fraud Reason",
                  "Location",
                  "IP Address",
                  "Action",
                ].map((col) => (
                  <th
                    key={col}
                    className="whitespace-nowrap px-3 py-2 text-left font-medium text-muted-foreground"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {incidents.map((incident, idx) => (
                <tr
                  key={`${incident.eventId}-${idx}`}
                  className="border-b border-border/50 transition-colors hover:bg-muted/30"
                >
                  <td className="whitespace-nowrap px-3 py-2 text-muted-foreground">
                    {incident.timestamp}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono">
                    {incident.campaignId}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono">
                    {incident.eventId}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {incident.sourceId}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {incident.trafficType}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {incident.fraudReason}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {incident.location}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono">
                    {incident.ipAddress}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    <StatusBadge status={incident.action} />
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
