// ─── TBF Contact Details ───────────────────────────────────────────────────────
// Single source of truth for all contact info used across the site.
// Update here and it propagates everywhere.

export const TBF_PHONE_NUMBERS = { primary: "+233 545 033 909", secondary: "+233 240 000 000" }; // TODO: confirm real numbers with Wunnam

export const TBF_EMAIL = "contact@thebanceyfoundation.org";

// ─── Social ───────────────────────────────────────────────────────────────────
// TODO: replace placeholder URLs with real TBF profile links

export const SOCIAL = {
  facebook:  { label: "Facebook",  href: "https://facebook.com" },   // TODO
  instagram: { label: "Instagram", href: "https://instagram.com" },  // TODO
  x:         { label: "X",         href: "https://x.com" },          // TODO
  linkedin:  { label: "LinkedIn",  href: "https://linkedin.com" },   // TODO
} as const;

export type SocialPlatform = keyof typeof SOCIAL;
