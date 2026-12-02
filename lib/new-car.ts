import type { FaqItem } from "./faq";
import type { Service } from "./services";
import { hasGift, includesWithGift } from "./gift";

/**
 * "Ochrona nowego auta" — ceramic protection for a car straight from the
 * dealer. The package has three coating terms, so its page is built from
 * this file instead of the single-price Sanity package (the Sanity entry
 * still feeds the card on /pakiety). Facts from the studio, 30.11.2026.
 */

export const NEW_CAR_SLUG = "ochrona-nowego-auta";
export const NEW_CAR_IMAGE = "/images/pakiety/nowe-auto.jpg";

export type NewCarVariant = {
  /** e.g. "Ceramika 3 lata" */
  name: string;
  years: string;
  price: string;
};

export const NEW_CAR_VARIANTS: NewCarVariant[] = [
  { name: "Ceramika 3 lata", years: "3 lata", price: "od 1 400 zł" },
  { name: "Ceramika 4 lata", years: "4 lata", price: "od 1 600 zł" },
  { name: "Ceramika 5 lat", years: "5 lat", price: "od 1 900 zł" },
];

export const NEW_CAR_PRICE_FROM = NEW_CAR_VARIANTS[0].price;
export const NEW_CAR_DURATION = "24 godziny";

export function newCarIncludes(years: string): string[] {
  const all = [
    "Mycie i dekontaminacja lakieru",
    "Jednoetapowe polerowanie (ślady z transportu i salonu)",
    `Powłoka ceramiczna — ${years}`,
    "Antydeszcz na szyby",
    "Certyfikat gwarancyjny",
  ];
  // While the gift is on, the rain repellent is listed in the gift instead.
  return hasGift(NEW_CAR_SLUG) ? includesWithGift(all) : all;
}

export const NEW_CAR_PROBLEM =
  "Nowe auto też ma ślady — z transportu, z placu i z mycia u dealera. Na lakierze w słońcu widać je od razu. Najlepszy moment na zabezpieczenie lakieru to początek: zanim auto zobaczy pierwszą zimę, sól i myjnię automatyczną.";

export const NEW_CAR_EFFECT = [
  "Lakier zabezpieczony od pierwszych kilometrów",
  "Usunięte ślady z transportu i salonu",
  "Głęboki połysk i łatwiejsze mycie",
  "Woda i brud łatwiej spływają z lakieru",
];

export const NEW_CAR_STEPS = [
  {
    n: "01",
    title: "Dzień 1, 9:00 — przywozisz auto",
    text: "Oglądamy lakier w dobrym świetle, mierzymy jego grubość i potwierdzamy wybrany wariant ochrony.",
  },
  {
    n: "02",
    title: "Mycie i dekontaminacja",
    text: "Usuwamy brud, osad i drobinki metalu, których nie zmyje zwykłe mycie — powłoka musi trafić na czysty lakier.",
  },
  {
    n: "03",
    title: "Polerowanie i ceramika",
    text: "Jednoetapowe polerowanie usuwa ślady z transportu i salonu. Potem nakładamy powłokę ceramiczną.",
  },
  {
    n: "04",
    title: "Dzień 2, 9:00 — odbierasz auto",
    text: "Przez noc powłoka utwardza się w ogrzewanym studiu. Dostajesz certyfikat gwarancyjny i zasady pielęgnacji.",
  },
];

export const NEW_CAR_CARE = [
  "Pierwsze 24 godziny auto zostaje u nas, w suchym studiu — powłoka nie może mieć kontaktu z deszczem ani rosą.",
  "Pierwsze mycie najwcześniej po 7 dniach. Powłoka utwardza się całkowicie w 2–3 tygodnie.",
  "Nie myj auta na myjni ze szczotkami — szczotki rysują lakier i skracają życie powłoki.",
  "Co 6 miesięcy zapraszamy na przegląd powłoki w studiu — to warunek gwarancji.",
];

export const NEW_CAR_FAQ: FaqItem[] = [
  {
    q: "Ile kosztuje ceramika na nowe auto?",
    a: "Ceramika na 3 lata — od 1 400 zł, na 4 lata — od 1 600 zł, na 5 lat — od 1 900 zł. W cenie jest mycie, dekontaminacja i jednoetapowe polerowanie. Do końca roku 5 pierwszych aut dostaje w prezencie antydeszcz na przednią szybę i detailing komory silnika (wartość 398 zł). Ostateczna cena zależy od wielkości auta — potwierdzimy ją przy oddaniu auta, oględziny są bezpłatne.",
  },
  {
    q: "Ile trwa zabezpieczenie lakieru nowego auta?",
    a: "24 godziny: zostawiasz auto o 9:00, odbierasz je następnego dnia o 9:00. Przez noc powłoka utwardza się w ogrzewanym studiu.",
  },
  {
    q: "Auto jest nowe — po co je polerować?",
    a: "Nowe auta często przyjeżdżają z salonu z drobnymi rysami po transporcie i myciu u dealera. Lekkie polerowanie usuwa je przed nałożeniem ceramiki, żeby powłoka nie zamknęła ich pod sobą na lata.",
  },
  {
    q: "Kiedy najlepiej to zrobić?",
    a: "Jak najszybciej po odbiorze z salonu — zanim lakier zobaczy pierwszą zimę, sól i myjnię automatyczną. Możesz przyjechać do nas prosto od dealera.",
  },
  {
    q: "Czym różnią się warianty 3, 4 i 5 lat?",
    a: "Trwałością powłoki — zakres prac jest ten sam. 3 lata wystarczą, jeśli planujesz wymienić auto po kilku latach, np. po leasingu. 4–5 lat ma sens, jeśli auto zostaje z Tobą na dłużej. Każdy wariant dostaje certyfikat gwarancyjny.",
  },
  {
    q: "Czy ceramika chroni przed rysami i odpryskami?",
    a: "Częściowo. Ceramika lepiej znosi mycie i drobne otarcia, chroni przed solą, ptasimi odchodami, żywicą i UV. Nie zatrzyma jednak uderzenia kamienia, klucza ani szczotek myjni automatycznej.",
  },
  {
    q: "Kiedy mogę pierwszy raz umyć auto i od czego zależy gwarancja?",
    a: "Pierwsze mycie — najwcześniej po 7 dniach, a powłoka utwardza się całkowicie w 2–3 tygodnie. Gwarancja wymaga przeglądu w studiu co 6 miesięcy i mycia bez myjni ze szczotkami.",
  },
];

/** The package card (on /pakiety, home, related links) for this package. */
export function newCarPackage(base: Service): Service {
  return {
    ...base,
    name: "Ceramika na nowe auto",
    tagline: "Powłoka ceramiczna dla auta prosto z salonu",
    short:
      "Jednoetapowe polerowanie i ceramika na 3, 4 lub 5 lat — gotowe w 24 godziny.",
    price: NEW_CAR_PRICE_FROM,
    priceValue: 1400,
    priceSeason: undefined,
    duration: NEW_CAR_DURATION,
    cycle: "Po odbiorze z salonu",
    image: NEW_CAR_IMAGE,
    problem: NEW_CAR_PROBLEM,
    effect: NEW_CAR_EFFECT,
    includes: newCarIncludes("3, 4 lub 5 lat"),
  };
}
