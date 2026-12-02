/**
 * Gift for the two ceramic packages advertised in Meta (December 2026):
 * "Ceramika na nowe auto" and "Polerowanie + ceramika 1 rok".
 *
 * Until GIFT_LAST_DAY (inclusive, Warsaw time) the package pages show a gift
 * panel, and the windshield rain repellent moves out of "W pakiecie" into the
 * gift. From the next day both switch back on their own — no deploy needed.
 *
 * "5 pierwszych aut" is counted by the studio: once five cars have booked,
 * set GIFT_LAST_DAY to yesterday (or ask for the panel to be hidden).
 * Values from the price list on /uslugi: antydeszcz od 149 zł, komora
 * silnika od 249 zł.
 */
export const GIFT_LAST_DAY = "2026-12-31";

export const GIFT_SLUGS = ["ochrona-nowego-auta", "polerowanie-ceramika-1-rok"];

export const GIFT = {
  title: "Prezent o wartości 398 zł",
  lead: "Dla 5 pierwszych aut do końca roku dorzucamy do pakietu:",
  items: [
    "Antydeszcz na przednią szybę (od 149 zł)",
    "Detailing komory silnika (od 249 zł)",
  ],
  note: "Liczy się kolejność zgłoszeń. Wartość według naszego cennika usług.",
};

function warsawToday(now: Date): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isGiftActive(now: Date = new Date()): boolean {
  return warsawToday(now) <= GIFT_LAST_DAY;
}

export function hasGift(slug: string, now: Date = new Date()): boolean {
  return isGiftActive(now) && GIFT_SLUGS.includes(slug);
}

/**
 * "W pakiecie" while the gift is on: the rain repellent is listed in the
 * gift instead ("Szyby + antydeszcz" → "Szyby", "Antydeszcz na szyby" out).
 */
export function includesWithGift(includes: string[]): string[] {
  return includes
    .map((item) => (/^szyby \+ antydeszcz$/i.test(item.trim()) ? "Szyby" : item))
    .filter((item) => !/^antydeszcz/i.test(item.trim()));
}
