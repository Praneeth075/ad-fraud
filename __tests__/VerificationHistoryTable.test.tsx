/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import { VerificationHistoryTable } from "@/components/identity/VerificationHistoryTable";
import { verificationHistory } from "@/data/identity";

describe("VerificationHistoryTable", () => {
  it("renders all column headers", () => {
    render(<VerificationHistoryTable />);
    expect(screen.getByText("Date")).toBeInTheDocument();
    expect(screen.getByText("User ID/Phone")).toBeInTheDocument();
    expect(screen.getByText("Verification Type")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Actions")).toBeInTheDocument();
  });

  it("renders a row for each history record", () => {
    render(<VerificationHistoryTable />);
    const rows = screen.getAllByRole("row");
    expect(rows.length).toBe(verificationHistory.length + 1);
  });

  it("renders View Details links", () => {
    render(<VerificationHistoryTable />);
    const links = screen.getAllByText("View Details");
    expect(links.length).toBe(verificationHistory.length);
  });
});
