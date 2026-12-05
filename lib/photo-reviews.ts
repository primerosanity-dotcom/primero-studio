/**
 * Real Google reviews WITH car photos, shown on the "Polerowanie + ceramika"
 * package pages. Texts are copied verbatim from the studio's Google Maps
 * profile; each card links to that exact review (Maps share link).
 *
 * Photos: the reviewers' own pictures, cropped to 4:3 so no licence plate
 * is in frame, kept in /public/images/opinie.
 */
export type PhotoReview = {
  name: string;
  /** Month the review was posted. */
  date: string;
  text: string;
  /** Car shown in the photo (alt text). */
  car: string;
  /** Local photo in /public/images/opinie. */
  photo: string;
  /** Share link to this single review in Google Maps. */
  url: string;
};

export const PHOTO_REVIEWS: PhotoReview[] = [
  {
    name: "Arek Cichocki",
    date: "grudzień 2026",
    text: "Polecam! Oddałem świeżo kupiony używany samochód z zaniedbanym lakierem oraz kilkoma drobnymi odpryskami a odebrałem auto jak nowe. Wybrałem pakiet ceramiki na 3 lata. Szybkie terminy i profesjonalna obsługa!",
    car: "Volvo",
    photo: "/images/opinie/arek-cichocki.jpg",
    url: "https://maps.app.goo.gl/yp88c17FCq8HfRZY6",
  },
  {
    name: "Adam Grzegorczyk",
    date: "listopad 2026",
    text: "Auto przyjechało porysowane po ostatniej polerce, a także z licznymi rysami przez dzieci przy klamkach. Dodatkowo na lakierze były jakieś smugi po chemii, które nie chciały w ogóle zejść, jednym słowem wyglądało to tragicznie. Skusiła mnie tu promocja , a także , pozytywne opinie innych klientów. Nie zawiodłem się, auto wygląda bardzo dobrze po polerce , rysy oraz smugi po chemii zniknęły, auto prezentuje się rewelacyjnie. Mam nadzieję, że położona ceramika rzeczywiście wytrzyma te 4-5 lat . Szczerze mogę polecić, pozdrawiam serdecznie. Pacjent Volvo XC 60",
    car: "Volvo XC60",
    photo: "/images/opinie/adam-grzegorczyk.jpg",
    url: "https://maps.app.goo.gl/KozyZL8ixLB393qa6",
  },
  {
    name: "oskar misiak",
    date: "listopad 2026",
    text: "Profesjonalnie dokonana korekta lakieru i nałożona ceramika 2 letnia, teraz czekamy na 1 deszcz zobaczyć jak się spisuje",
    car: "Auto",
    photo: "/images/opinie/oskar-misiak.jpg",
    url: "https://maps.app.goo.gl/3pDjSktoGofzJEkS9",
  },
  {
    name: "Krystian Jatczak",
    date: "listopad 2026",
    text: "Zdecydowanie polecam! Oddałem do detailingu dwa samochody – BMW 640d oraz Porsche Macan – i jestem bardzo zadowolony z efektu. Oba auta prezentują się rewelacyjnie! Czarny lakier został pięknie odświeżony i wypolerowany, dzięki czemu nabrał niesamowitej głębi oraz połysku. Samochody wyglądają elegancko i niemal jak nowe. Widać ogromną dbałość o szczegóły, zarówno na lakierze, jak i na felgach oraz we wnętrzu. Profesjonalne podejście, świetna jakość wykonania i efekt, który naprawdę robi wrażenie. Widać, że praca została wykonana z dużą starannością i pasją. Jestem bardzo zadowolony z usługi. Z czystym sumieniem polecam każdemu, kto chce zadbać o swój samochód i uzyskać efekt premium! Na pewno wrócę ponownie.",
    car: "Porsche Macan",
    photo: "/images/opinie/krystian-jatczak.jpg",
    url: "https://maps.app.goo.gl/kRvdNYtDnY6dExB59",
  },
  {
    name: "M",
    date: "listopad 2026",
    text: "Polecam! Jestem mega zadowolona. Auto wygląda lepiej niż przy odbiorze z salonu :)",
    car: "Mercedes GLC",
    photo: "/images/opinie/m-mercedes-glc.jpg",
    url: "https://maps.app.goo.gl/vKKELEmUaqDhQLu28",
  },
  {
    name: "Przemysław Grzesiek",
    date: "listopad 2026",
    text: "Bardzo ładnie chłopaki wyprowadzili zaniedbany lakier na moim autku! Szybko i porządnie ! Polecam !",
    car: "Ford Mustang",
    photo: "/images/opinie/przemyslaw-grzesiek.jpg",
    url: "https://maps.app.goo.gl/JVQRpKzHbhHe7vmL7",
  },
];
