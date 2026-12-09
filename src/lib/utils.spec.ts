import { describe, it, expect, vi, afterEach } from "vitest";
import { cn, getAssetUrl } from "./utils";

describe("cn function", () => {
  it("should merge classes correctly", () => {
    expect(cn("text-red-500", "bg-blue-500")).toBe("text-red-500 bg-blue-500");
  });

  it("should handle conditional classes", () => {
    const isActive = true;
    expect(cn("base-class", isActive && "active-class")).toBe(
      "base-class active-class",
    );
  });

  it("should handle false and null conditions", () => {
    const isActive = false;
    expect(cn("base-class", isActive && "active-class", null)).toBe(
      "base-class",
    );
  });

  it("should merge tailwind classes properly", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("should work with object notation", () => {
    expect(cn("base", { conditional: true, "not-included": false })).toBe(
      "base conditional",
    );
  });
});

describe("getAssetUrl function", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("should return empty string as-is", () => {
    expect(getAssetUrl("")).toBe("");
  });

  it("should return path without double slashes for root base", () => {
    vi.stubEnv("BASE_URL", "/");
    expect(getAssetUrl("/img/episodes/S1E0.png")).toBe(
      "/img/episodes/S1E0.png",
    );
  });

  it("should prepend non-root base path without double slashes", () => {
    vi.stubEnv("BASE_URL", "/zenikast/");
    expect(getAssetUrl("/img/episodes/S1E0.png")).toBe(
      "/zenikast/img/episodes/S1E0.png",
    );
  });
});
