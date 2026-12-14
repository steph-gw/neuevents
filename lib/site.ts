export const SITE_NAME = "neu events";

export const SITE_BROWSER_TITLE =
  "Hawaii Wedding & Event Planner | neu events";

export const SITE_DESCRIPTION =
  "Award-winning wedding and event planning in Hawaii — weddings, corporate events, celebrations of life, and destination travel. Naturally elegant, beautifully planned since 2000.";

export const SITE_OG_TITLE =
  "Life's Most Meaningful Moments, Beautifully Planned | neu events";

export const SITE_OG_DESCRIPTION =
  "Weddings, events, celebrations of life, and travel — thoughtfully planned across Hawaii and beyond by the neu events team.";

/** The one public address search engines should see. The bare domain redirects here. */
export const PRODUCTION_SITE_URL = "https://www.neuevents.com";

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  // Live site: always the real domain, never the temporary *.vercel.app address.
  if (process.env.VERCEL_ENV === "production") {
    return PRODUCTION_SITE_URL;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return PRODUCTION_SITE_URL;
}

/** Preview deployments and local copies must never be indexed alongside the live site. */
export function isIndexable() {
  return !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
}
