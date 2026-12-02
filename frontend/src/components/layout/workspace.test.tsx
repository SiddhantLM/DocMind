import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Workspace } from "./workspace";

vi.mock("@/hooks/use-health", () => ({
  useHealth: () => ({ isPending: false, isError: false }),
}));

it("shows the workspace, connected API and honest empty states", () => {
  render(<Workspace />);
  expect(
    screen.getByRole("heading", { name: "Ask your documents" }),
  ).toBeTruthy();
  expect(screen.getByText("API connected")).toBeTruthy();
  expect(screen.getByText("No documents uploaded.")).toBeTruthy();
  expect(
    (screen.getByRole("button", { name: "Send" }) as HTMLButtonElement)
      .disabled,
  ).toBe(true);
});
