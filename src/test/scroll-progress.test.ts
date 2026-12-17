import { describe, expect, it } from "vitest";

import { scrollProgress } from "@/hooks/use-scroll-progress";

describe("scrollProgress", () => {
  it("pinned section runs 0 to 1 while it is stuck", () => {
    expect(scrollProgress(0, 3000, 1000, "pin")).toBe(0);
    expect(scrollProgress(-1000, 3000, 1000, "pin")).toBe(0.5);
    expect(scrollProgress(-2000, 3000, 1000, "pin")).toBe(1);
    expect(scrollProgress(500, 3000, 1000, "pin")).toBe(0);
  });

  it("through mode runs from entering to leaving the screen", () => {
    expect(scrollProgress(1000, 500, 1000, "through")).toBe(0);
    expect(scrollProgress(-500, 500, 1000, "through")).toBe(1);
  });
});
