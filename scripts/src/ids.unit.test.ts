import { describe, it, expect } from "vitest";
import { formatId, parseId, isValidId } from "./ids.js";

// Unit / example tests for the ID parser (task 8.4).
describe("ID parser edge cases", () => {
  it("accepts boundary numbers 000 and 999", () => {
    expect(isValidId("BR-000")).toBe(true);
    expect(isValidId("OBS-999")).toBe(true);
    expect(formatId("BR", 0)).toBe("BR-000");
    expect(formatId("OBS", 999)).toBe("OBS-999");
    expect(parseId("BR-000")).toEqual({ prefix: "BR", n: 0 });
    expect(parseId("OBS-999")).toEqual({ prefix: "OBS", n: 999 });
  });

  it("rejects wrong digit counts", () => {
    expect(isValidId("BR-1")).toBe(false);
    expect(isValidId("BR-01")).toBe(false);
    expect(isValidId("BR-0001")).toBe(false);
    expect(parseId("BR-1")).toBeNull();
    expect(parseId("BR-0001")).toBeNull();
  });

  it("rejects lowercase prefixes", () => {
    expect(isValidId("br-001")).toBe(false);
    expect(isValidId("Br-001")).toBe(false);
    expect(parseId("br-001")).toBeNull();
  });

  it("rejects unknown prefixes", () => {
    expect(isValidId("XX-001")).toBe(false);
    expect(isValidId("FOO-001")).toBe(false);
    expect(parseId("ZZZ-001")).toBeNull();
  });

  it("rejects a missing hyphen", () => {
    expect(isValidId("BR001")).toBe(false);
    expect(isValidId("BR_001")).toBe(false);
    expect(parseId("BR001")).toBeNull();
  });

  it("rejects extra surrounding content", () => {
    expect(isValidId(" BR-001")).toBe(false);
    expect(isValidId("BR-001 ")).toBe(false);
    expect(isValidId("BR-001-002")).toBe(false);
    expect(isValidId("xBR-001")).toBe(false);
  });
});
