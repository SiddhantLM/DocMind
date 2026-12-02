import { describe, expect, it, vi } from "vitest";
import { api, getHealth } from "./api";

describe("health client", () => {
  it("requests the real liveness route and validates its payload", async () => {
    const request = vi
      .spyOn(api, "get")
      .mockResolvedValueOnce({ data: { status: "ok" } });
    try {
      await expect(getHealth()).resolves.toEqual({ status: "ok" });
      expect(request).toHaveBeenCalledWith("/health", { signal: undefined });
      request.mockResolvedValueOnce({ data: { status: "unknown" } });
      await expect(getHealth()).rejects.toThrow();
    } finally {
      request.mockRestore();
    }
  });
});
