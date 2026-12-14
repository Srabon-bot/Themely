import { describe, expect, it } from "vitest";
import { getHistoryShortcut } from "./shortcuts";

const base = { key: "z", metaKey: false, ctrlKey: true, shiftKey: false };

describe("getHistoryShortcut", () => {
  it("maps Ctrl/Cmd+Z to undo and Shift variant to redo", () => {
    expect(getHistoryShortcut(base)).toBe("undo");
    expect(getHistoryShortcut({ ...base, metaKey: true, ctrlKey: false })).toBe("undo");
    expect(getHistoryShortcut({ ...base, shiftKey: true })).toBe("redo");
  });
  it("maps Ctrl+Y to redo", () => {
    expect(getHistoryShortcut({ ...base, key: "y" })).toBe("redo");
  });
  it("ignores unmodified keys and other combos", () => {
    expect(getHistoryShortcut({ ...base, ctrlKey: false })).toBeNull();
    expect(getHistoryShortcut({ ...base, key: "s" })).toBeNull();
    expect(getHistoryShortcut({ ...base, key: "a" })).toBeNull();
  });
});
