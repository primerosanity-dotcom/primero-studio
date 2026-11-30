import type { FaqItem } from "./faq";

/**
 * Bon podarunkowy — gift voucher page. Terms are the same as printed on the
 * voucher itself (PRIMERO_Bon_podarunkowy_DL_v6). Facts from the studio,
 * 30.11.2026: any amount or any package, validity chosen by the buyer,
 * payment by cash, card, BLIK or transfer (VAT invoice on request), the
 * voucher is picked up in the studio; it can be ordered by phone.
 */

export const VOUCHER_PATH = "/bon-podarunkowy";
export const VOUCHER_IMAGE = "/images/bon-podarunkowy.png";
export const VOUCHER_BACK_IMAGE = "/images/bon-podarunkowy-tyl.png";

export const VOUCHER_OCCASIONS = [
  "Święta i Mikołajki",
  "Urodziny i imieniny",
  "Rocznica, Dzień Ojca, Dzień Chłopaka",
  "Nowe auto w rodzinie",
  "Podziękowanie dla pracownika lub klienta — z fakturą VAT na firmę",
];

/** Packages suggested as a gift, in this order (missing ones are skipped). */
export const VOUCHER_PACKAGE_IDEAS = [
  "pranie-wnetrza",
  "ochrona-na-zime",
  "mycie-wnetrze",
  "wnetrze-jak-nowe",
  "polerowanie-wosk",
  "polerowanie-ceramika-1-rok",
  "ochrona-nowego-auta",
  "pelny-detailing",
];

export const VOUCHER_BUY_STEPS = [
  {
    n: "01",
    title: "Zadzwoń lub napisz",
    text: "Powiedz, na jaką kwotę lub jaki pakiet ma być bon i do kiedy ma być ważny. Bon zamówisz też przez telefon.",
  },
  {
    n: "02",
    title: "Zapłać wygodnie",
    text: "Gotówka, karta, BLIK lub przelew. Na życzenie wystawimy fakturę VAT.",
  },
  {
    n: "03",
    title: "Odbierz bon w studiu",
    text: "Elegancki bon z numerem, pieczęcią i podpisem czeka na Ciebie przy ul. Papiernicza 7R w Łodzi.",
  },
];

/** Same three steps as on the back of the printed voucher. */
export const VOUCHER_USE_STEPS = [
  { n: "01", title: "Umów termin", text: "Zadzwoń lub napisz na WhatsApp." },
  { n: "02", title: "Podaj numer bonu", text: "Znajdziesz go w polu „Nr bonu”." },
  { n: "03", title: "Przyjedź i oddaj bon", text: "ul. Papiernicza 7R, Łódź." },
];

/** Terms printed on the voucher. */
export const VOUCHER_TERMS = [
  "Bon można wykorzystać jednorazowo — na wskazaną wartość lub usługę.",
  "Jeśli usługa kosztuje więcej, różnicę można dopłacić.",
  "Niewykorzystana część wartości nie przechodzi na kolejną wizytę.",
  "Bon jest ważny do daty wpisanej na bonie i nie podlega wymianie na gotówkę.",
  "Bon bez numeru, pieczęci i podpisu studia jest nieważny.",
];

export const VOUCHER_FAQ: FaqItem[] = [
  {
    q: "Na jaką kwotę można kupić bon podarunkowy na detailing?",
    a: "Na dowolną kwotę. Możesz też wybrać konkretny pakiet — wtedy wpisujemy jego nazwę na bonie.",
  },
  {
    q: "Jak długo jest ważny voucher?",
    a: "Termin ważności wybierasz przy zakupie — wpisujemy go na bonie w polu „Ważny do”.",
  },
  {
    q: "Jak mogę zapłacić za bon?",
    a: "Gotówką, kartą, BLIK-iem lub przelewem. Na życzenie wystawiamy fakturę VAT — także na firmę.",
  },
  {
    q: "Czy mogę zamówić bon przez telefon?",
    a: "Tak. Zadzwoń lub napisz na WhatsApp — ustalimy kwotę albo pakiet i termin ważności, a gotowy bon odbierzesz w studiu przy ul. Papiernicza 7R w Łodzi.",
  },
  {
    q: "Co jeśli wybrana usługa kosztuje więcej albo mniej niż bon?",
    a: "Jeśli usługa kosztuje więcej, różnicę można dopłacić na miejscu. Bon wykorzystuje się jednorazowo — niewykorzystana część wartości nie przechodzi na kolejną wizytę.",
  },
  {
    q: "Czy bon można wymienić na gotówkę?",
    a: "Nie. Bon można wykorzystać tylko na usługi w naszym studiu, do daty wpisanej na bonie.",
  },
  {
    q: "Jak obdarowany wykorzysta bon?",
    a: "Wystarczy, że zadzwoni lub napisze na WhatsApp, umówi termin, poda numer bonu i przyjedzie z bonem do studia. Oględziny auta na miejscu są bezpłatne.",
  },
];
