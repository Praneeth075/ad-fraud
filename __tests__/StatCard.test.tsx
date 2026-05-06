/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import { StatCard } from "@/components/shared/StatCard";

describe("StatCard", () => {
  it("renders title and value", () => {
    render(<StatCard title="Total Traffic" value="1,245,678" />);
    expect(screen.getByText("Total Traffic")).toBeInTheDocument();
    expect(screen.getByText("1,245,678")).toBeInTheDocument();
  });

  it("renders subtitle when provided", () => {
    render(<StatCard title="Total Traffic" value="1,245,678" subtitle="clicks" />);
    expect(screen.getByText("clicks")).toBeInTheDocument();
  });

  it("renders negative delta with green colour class", () => {
    const { container } = render(
      <StatCard title="Fraud Rate" value="8.4%" delta={-0.5} />
    );
    const deltaEl = container.querySelector(".text-green-500");
    expect(deltaEl).toBeInTheDocument();
  });

  it("renders positive delta with red colour class", () => {
    const { container } = render(
      <StatCard title="Fraud Rate" value="8.4%" delta={0.5} />
    );
    const deltaEl = container.querySelector(".text-red-500");
    expect(deltaEl).toBeInTheDocument();
  });

  it("does not render delta element when delta is undefined", () => {
    const { container } = render(<StatCard title="Revenue" value="$3,240" />);
    expect(container.querySelector(".text-green-500")).toBeNull();
    expect(container.querySelector(".text-red-500")).toBeNull();
  });
});
