/**
 * Public review platforms. Paste live Lorraine Beauté URLs when the profiles exist.
 * Placeholder strings must keep YOUR- so the store does not pretend they are live.
 */
export type ReviewPlatform = {
  id: "trustpilot" | "google";
  name: string;
  blurb: string;
  pageUrl: string;
  writeUrl: string;
};

export const REVIEW_PLATFORMS: ReviewPlatform[] = [
  {
    id: "trustpilot",
    name: "Trustpilot",
    blurb: "Independent notes on Lorraine Beauté, when the page is live.",
    pageUrl: "https://www.trustpilot.com/review/YOUR-LORRAINE-BEAUTE-DOMAIN",
    writeUrl: "https://www.trustpilot.com/evaluate/YOUR-LORRAINE-BEAUTE-DOMAIN",
  },
  {
    id: "google",
    name: "Google reviews",
    blurb: "Find the house on Google when the listing is connected.",
    pageUrl: "https://www.google.com/maps/search/?api=1&query=YOUR-LORRAINE-BEAUTE-GOOGLE-PLACE",
    writeUrl: "https://search.google.com/local/writereview?placeid=YOUR-GOOGLE-PLACE-ID",
  },
];

export function isLiveReviewUrl(url: string): boolean {
  return /^https?:\/\//i.test(url) && !url.includes("YOUR-");
}
