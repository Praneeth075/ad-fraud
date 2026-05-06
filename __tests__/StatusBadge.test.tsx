/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import { StatusBadge } from "@/components/shared/StatusBadge";

describe("StatusBadge", () => {
  const cases = [
    { status: "Blocked", expectedClass: "text-red-700" },
    { status: "Flagged", expectedClass: "text-amber-700" },
    { status: "Allowed", expectedClass: "text-green-700" },
    { status: "Verified", expectedClass: "text-green-700" },
    { status: "Pending", expectedClass: "text-amber-700" },
    { status: "Failed", expectedClass: "text-red-700" },
  ] as const;

  cases.forEach(({ status, expectedClass }) => {
    it(`renders "${status}" with correct styling`, () => {
      const { container } = render(<StatusBadge status={status} />);
      expect(screen.getByText(status)).toBeInTheDocument();
      expect(container.firstChild).toHaveClass(expectedClass);
    });
  });
});
