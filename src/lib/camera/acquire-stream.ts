export type CameraErrorCode =
  | "unsupported"
  | "denied"
  | "not-found"
  | "failed";

export class CameraError extends Error {
  constructor(
    message: string,
    readonly code: CameraErrorCode
  ) {
    super(message);
    this.name = "CameraError";
  }
}

/** Tries front camera first, then any camera, works across iOS Safari and Android Chrome. */
export async function acquireUserCameraStream(): Promise<MediaStream> {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    throw new CameraError(
      "Camera is not supported in this browser. Try uploading a photo instead.",
      "unsupported"
    );
  }

  const constraints: MediaStreamConstraints[] = [
    { video: { facingMode: { ideal: "user" }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false },
    { video: { facingMode: "user" }, audio: false },
    { video: { facingMode: { ideal: "environment" } }, audio: false },
    { video: true, audio: false },
  ];

  let lastErr: unknown;
  for (const c of constraints) {
    try {
      return await navigator.mediaDevices.getUserMedia(c);
    } catch (e) {
      lastErr = e;
    }
  }

  const name = lastErr instanceof DOMException ? lastErr.name : "";
  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    throw new CameraError(
      "Camera access was blocked. Allow camera for this site in your browser settings, or upload a photo instead.",
      "denied"
    );
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    throw new CameraError("No camera found on this device. Upload a photo instead.", "not-found");
  }
  throw new CameraError(
    "Could not start the camera. Try again or upload a photo from your gallery.",
    "failed"
  );
}

export function compressDataUrl(dataUrl: string, maxWidth = 1600, quality = 0.88): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("canvas"));
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => reject(new Error("image load"));
    img.src = dataUrl;
  });
}

/** Mean luma 0-255. Used to warn before a dark or blown-out scan. */
export function estimateImageLuma(dataUrl: string): Promise<number> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const w = 64;
      const h = Math.max(1, Math.round((img.height / img.width) * w));
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(128);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      const { data } = ctx.getImageData(0, 0, w, h);
      let sum = 0;
      for (let i = 0; i < data.length; i += 4) {
        sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      }
      resolve(sum / (data.length / 4));
    };
    img.onerror = () => resolve(128);
    img.src = dataUrl;
  });
}
