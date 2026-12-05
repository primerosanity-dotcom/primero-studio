export type Review = {
  name: string;
  date: string;
  text: string;
  /** avatar colour pairing */
  tone: string;
};

/** The studio's Google Business Profile — canonical cid link. */
export const GOOGLE_URL = "https://maps.google.com/?cid=4122063228309782347";

/**
 * The same profile opened straight on its "Opinie" tab (the !9m1!1b1 flag).
 * Every review card and "Zobacz wszystkie opinie" link here.
 */
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Primero.Studio/@51.7449989,19.5137918,17z/data=!4m8!3m7!1s0x471a3300036965dd:0x393482aaa11abf4b!8m2!3d51.7449989!4d19.5137918!9m1!1b1!16s%2Fg%2F11nv03r0dq";

/**
 * Deliberately empty. Reviews shown to visitors must be real ones the studio
 * actually received, entered in Studio → Opinie (or pulled from the Business
 * Profile). Inventing them is both dishonest and, in the EU, unlawful — the
 * Omnibus directive bans presenting fabricated reviews as genuine.
 *
 * With no reviews the section still renders: the Google rating and a link to
 * the profile, and nothing made up.
 */
export const REVIEWS: Review[] = [];
export const RATING: string | null = null;
export const REVIEW_COUNT: number | null = null;
