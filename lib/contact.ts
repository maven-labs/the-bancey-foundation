// ─── TBF Contact Details ───────────────────────────────────────────────────────
// Single source of truth for all contact info used across the site.
// Update here and it propagates everywhere.

export const TBF_PHONE_PRIMARY = "+233 545 033 909";
export const TBF_PHONE_PRIMARY_HREF = "tel:+233545033909";

export const TBF_PHONE_SECONDARY = "+233 240 000 000"; // TODO: confirm real number with Wunnam
export const TBF_PHONE_SECONDARY_HREF = "tel:+233240000000";

export const TBF_EMAIL = "contact@thebanceyfoundation.org";
export const TBF_EMAIL_HREF = `mailto:${TBF_EMAIL}`;

// ─── Social ───────────────────────────────────────────────────────────────────
// TODO: replace placeholder URLs with real TBF profile links

export const SOCIAL = {
  facebook:  { label: "Facebook",  href: "https://facebook.com" },   // TODO
  instagram: { label: "Instagram", href: "https://instagram.com" },  // TODO
  x:         { label: "X",         href: "https://x.com" },          // TODO
  linkedin:  { label: "LinkedIn",  href: "https://linkedin.com" },   // TODO
} as const;

export type SocialPlatform = keyof typeof SOCIAL;
