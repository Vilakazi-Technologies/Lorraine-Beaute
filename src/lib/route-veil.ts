export const PRELOADER_ATTR = "data-preloader";

export function showRouteVeil(opts?: { title?: string; variant?: "brand" | "page" }) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute(PRELOADER_ATTR, "on");
  const wordmark = document.querySelector<HTMLElement>(".route-veil-wordmark");
  if (!wordmark) return;

  const variant = opts?.variant ?? "brand";
  const title = opts?.title?.trim() || "Lorraine Beauté";
  wordmark.textContent = title;
  wordmark.dataset.variant = variant;
}

export function hideRouteVeil() {
  if (typeof document === "undefined") return;
  document.documentElement.removeAttribute(PRELOADER_ATTR);
}
