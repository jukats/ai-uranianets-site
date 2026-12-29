import { describe, expect, it } from "vitest";
import { BOT_LINK, PAY_29, PAY_39, getPhase, payLink } from "@/lib/phase";

describe("phase", () => {
  it("switches at the right moments", () => {
    expect(getPhase(Date.parse("2026-12-07T16:59:59Z"))).toBe("A");
    expect(getPhase(Date.parse("2026-12-07T17:00:00Z"))).toBe("B");
    expect(getPhase(Date.parse("2026-12-10T20:59:59Z"))).toBe("B");
    expect(getPhase(Date.parse("2026-12-10T21:00:00Z"))).toBe("C");
  });
  it("links", () => {
    expect(payLink("A")).toBe(BOT_LINK);
    expect(payLink("B")).toBe(PAY_29);
    expect(payLink("C")).toBe(PAY_39);
  });
});
