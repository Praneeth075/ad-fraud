/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FraudIncidentsTable } from "@/components/fraud/FraudIncidentsTable";
import { recentFraudIncidents } from "@/data/fraud";

describe("FraudIncidentsTable", () => {
  it("renders all column headers", () => {
    render(<FraudIncidentsTable incidents={recentFraudIncidents} />);
    expect(screen.getByText("Timestamp")).toBeInTheDocument();
    expect(screen.getByText("Campaign ID")).toBeInTheDocument();
    expect(screen.getByText("Action")).toBeInTheDocument();
  });

  it("renders a row for each incident", () => {
    render(<FraudIncidentsTable incidents={recentFraudIncidents} />);
    const rows = screen.getAllByRole("row");
    // +1 for the header row
    expect(rows.length).toBe(recentFraudIncidents.length + 1);
  });

  it("renders empty table body when no incidents", () => {
    render(<FraudIncidentsTable incidents={[]} />);
    const rows = screen.getAllByRole("row");
    expect(rows.length).toBe(1); // header only
  });

  it("shows Blocked badge for blocked incidents", () => {
    const blocked = recentFraudIncidents.filter((i) => i.action === "Blocked");
    render(<FraudIncidentsTable incidents={blocked} />);
    const badges = screen.getAllByText("Blocked");
    expect(badges.length).toBe(blocked.length);
  });
});
