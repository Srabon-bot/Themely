/**
 * Local image upload handling (ADR-011): validate the file, show an
 * immediate object-URL preview, and produce a downscaled data-URL
 * small enough to persist in localStorage. No upload API is used.
 * DOM/canvas work lives here (client-only); validation is pure.
 */

export const MAX_IMAGE_EDGE = 1600;
export const MAX_DATA_URL_LENGTH = 800_000;
export const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

export type ImageFileProblem = "not-image" | "too-large" | "decode-failed";

export class ImageFileError extends Error {
  readonly problem: ImageFileProblem;

  constructor(problem: ImageFileProblem) {
    super(problem);
    this.name = "ImageFileError";
    this.problem = problem;
  }
}

/** Pure metadata validation (unit-tested without a DOM). */
export function validateImageFile(file: {
  type: string;
  size: number;
}): ImageFileProblem | null {
  if (!file.type.startsWith("image/")) return "not-image";
  if (file.size > MAX_IMAGE_BYTES) return "too-large";
  return null;
}

export interface ProcessedImageFile {
  /** Session-only preview URL; caller owns revoking it. */
  objectUrl: string;
  /** Downscaled data-URL to persist, or null when too large. */
  dataUrl: string | null;
  /** True when the encoded image exceeded the persistence cap. */
  tooLarge: boolean;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("decode failed"));
    img.decoding = "async";
    img.src = src;
  });
}

/**
 * Validate + decode + downscale a user-selected image.
 * Throws ImageFileError; returns a session preview URL always,
 * plus a persistable data-URL when it fits the cap.
 */
export async function processImageFile(
  file: File,
): Promise<ProcessedImageFile> {
  const problem = validateImageFile(file);
  if (problem) throw new ImageFileError(problem);

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImage(objectUrl);
    const scale = Math.min(
      1,
      MAX_IMAGE_EDGE / Math.max(img.naturalWidth, img.naturalHeight, 1),
    );
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new ImageFileError("decode-failed");
    ctx.drawImage(img, 0, 0, width, height);

    const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
    const dataUrl = canvas.toDataURL(mime, 0.82);
    const tooLarge = dataUrl.length > MAX_DATA_URL_LENGTH;
    return { objectUrl, dataUrl: tooLarge ? null : dataUrl, tooLarge };
  } catch {
    URL.revokeObjectURL(objectUrl);
    throw new ImageFileError("decode-failed");
  }
}
