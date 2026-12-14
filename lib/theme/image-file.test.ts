import { describe, expect, it } from "vitest";
import {
  MAX_IMAGE_BYTES,
  validateImageFile,
} from "./image-file";

describe("validateImageFile", () => {
  it("accepts ordinary images", () => {
    expect(validateImageFile({ type: "image/jpeg", size: 120_000 })).toBeNull();
    expect(validateImageFile({ type: "image/png", size: 0 })).toBeNull();
  });
  it("rejects non-images and oversized files", () => {
    expect(validateImageFile({ type: "application/pdf", size: 10 })).toBe("not-image");
    expect(validateImageFile({ type: "text/plain", size: 10 })).toBe("not-image");
    expect(
      validateImageFile({ type: "image/png", size: MAX_IMAGE_BYTES + 1 }),
    ).toBe("too-large");
  });
});
