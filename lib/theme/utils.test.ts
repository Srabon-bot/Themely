import { describe, expect, it } from "vitest";
import { deepEqual } from "./equality";
import { formatBdt, resolveSelectedProducts } from "./mock-products";
import { isSafeUrl } from "./schema";
import { createDefaultThemeConfig } from "./defaults";

describe("deepEqual", () => {
  it("compares nested configs structurally", () => {
    const a = createDefaultThemeConfig();
    const b = createDefaultThemeConfig();
    expect(deepEqual(a, b)).toBe(true);
    b.hero.heading = "Changed";
    expect(deepEqual(a, b)).toBe(false);
  });
  it("is order-sensitive for arrays and strict on primitives", () => {
    expect(deepEqual([1, 2], [2, 1])).toBe(false);
    expect(deepEqual("1", 1)).toBe(false);
    expect(deepEqual(null, {})).toBe(false);
  });
});

describe("isSafeUrl", () => {
  it("allows http(s), root-relative, fragments, and empty", () => {
    expect(isSafeUrl("https://example.com/x.png")).toBe(true);
    expect(isSafeUrl("/images/hero.jpg")).toBe(true);
    expect(isSafeUrl("#featured")).toBe(true);
    expect(isSafeUrl("")).toBe(true);
  });
  it("rejects scriptable and protocol-relative URLs", () => {
    expect(isSafeUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeUrl("//evil.example/x")).toBe(false);
    expect(isSafeUrl("data:text/html;base64,PHNjcmlwdD4=")).toBe(false);
  });
});

describe("products + money", () => {
  it("resolves selected ids in order, skipping stale ones", () => {
    const resolved = resolveSelectedProducts(["essential-crew-tees", "gone", "round-sunglasses"]);
    expect(resolved.map((p) => p.id)).toEqual(["essential-crew-tees", "round-sunglasses"]);
  });
  it("formats BDT with lakh grouping", () => {
    expect(formatBdt(950)).toBe("৳950");
    expect(formatBdt(234850)).toBe("৳2,34,850");
  });
});
