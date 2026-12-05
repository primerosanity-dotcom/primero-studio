/**
 * Real Google reviews WITH car photos, shown on the "Polerowanie + ceramika"
 * package pages. Texts are copied verbatim from the studio's Google Maps
 * profile; each card links to that exact review (Maps share link).
 *
 * Photos stay on Google's CDN (next/image caches them). `zoom` crops the
 * frame from the top-left corner so licence plates fall outside it.
 */
export type PhotoReview = {
  name: string;
  /** Month the review was posted. */
  date: string;
  text: string;
  /** Car shown in the photo (alt text). */
  car: string;
  /** Google photo URL without the size suffix. */
  photo: string;
  /** Share link to this single review in Google Maps. */
  url: string;
  /** Crop: scale + origin, so a plate at the edge is cut out of frame. */
  zoom?: { scale: number; origin: string };
};

const G = "https://lh3.googleusercontent.com/grass-cs/";

export const PHOTO_REVIEWS: PhotoReview[] = [
  {
    name: "Arek Cichocki",
    date: "grudzień 2026",
    text: "Polecam! Oddałem świeżo kupiony używany samochód z zaniedbanym lakierem oraz kilkoma drobnymi odpryskami a odebrałem auto jak nowe. Wybrałem pakiet ceramiki na 3 lata. Szybkie terminy i profesjonalna obsługa!",
    car: "Volvo",
    photo: `${G}AABkmLe8juUMJlUv6Q1KuODViLjw4R0i0sEznBhBCmbkMYCSmHFAdjCxMka18jZGMJp8j-7L-kigb-6z2lOw6soo-U_We2W-DmMaPm9tX84ZIV1Gn5JPUwkUTd4tI7nKb2-Kv12xbhM8QKO_xpLW`,
    url: "https://maps.app.goo.gl/yp88c17FCq8HfRZY6",
    zoom: { scale: 1.4, origin: "50% 0%" },
  },
  {
    name: "Adam Grzegorczyk",
    date: "listopad 2026",
    text: "Auto przyjechało porysowane po ostatniej polerce, a także z licznymi rysami przez dzieci przy klamkach. Dodatkowo na lakierze były jakieś smugi po chemii, które nie chciały w ogóle zejść, jednym słowem wyglądało to tragicznie. Skusiła mnie tu promocja , a także , pozytywne opinie innych klientów. Nie zawiodłem się, auto wygląda bardzo dobrze po polerce , rysy oraz smugi po chemii zniknęły, auto prezentuje się rewelacyjnie. Mam nadzieję, że położona ceramika rzeczywiście wytrzyma te 4-5 lat . Szczerze mogę polecić, pozdrawiam serdecznie. Pacjent Volvo XC 60",
    car: "Volvo XC60",
    photo: `${G}AABkmLcZq6JPipAALHgemSpA8jT1-Rm8_4ibWDon-T3a-5yqP2lbLxxNV3jZM0l63oV7e3WB_jmxGOQWVDNQ90mrAA2Ho0d7W30i2zad6QcoyMoWgmn14IIlZz78vJonM-3J4O3CJEexg17aIdkW`,
    url: "https://maps.app.goo.gl/KozyZL8ixLB393qa6",
  },
  {
    name: "oskar misiak",
    date: "listopad 2026",
    text: "Profesjonalnie dokonana korekta lakieru i nałożona ceramika 2 letnia, teraz czekamy na 1 deszcz zobaczyć jak się spisuje",
    car: "Auto",
    photo: `${G}AABkmLcVdOKltF0JyOhi5IJ38btLCLraxY45AZMXe-uLCdoKnlYK3ga1t_2vEFwkmt9ZK6EENCjZWuPZrnvIRmv7-WMfi1TnJRU6QogMlgy3eFY4cBFuM8ck69cs4s6NWIo3j_6FtbsBmO2JqSwD`,
    url: "https://maps.app.goo.gl/3pDjSktoGofzJEkS9",
  },
  {
    name: "Евгений Скоропадский",
    date: "listopad 2026",
    text: "Остался очень доволен работой студии! Ребята большие молодцы, всё сделали на высшем уровне. Проводили полировку кузова, нанесли керамическое покрытие, устранили царапины с помощью подкраски и вывели вмятины. Результат действительно порадовал — автомобиль выглядит отлично. Видно, что работают профессионалы, с вниманием к деталям и любовью к своему делу. Отдельное спасибо за качество работы, отношение к клиенту и отличный результат! Однозначно рекомендую студию тем, кто хочет привести свой автомобиль в идеальное состояние.",
    car: "Audi A6",
    photo: `${G}AABkmLepDMe3Z44nFZQ3czU-IIAtMQ51AUlxETVM8LPqAc-xsy0fo23XZ78HjOoHnZgWcRAxwH4Qpi4P8OiVPukXcQCp5vBG1X51Es5SN7-l7U9onOuet7-OAlpyrRe4KagPJdgqLZMhgnMU9fAv`,
    url: "https://maps.app.goo.gl/cRLyoGN2cXUARjvP6",
  },
  {
    name: "Krystian Jatczak",
    date: "listopad 2026",
    text: "Zdecydowanie polecam! Oddałem do detailingu dwa samochody – BMW 640d oraz Porsche Macan – i jestem bardzo zadowolony z efektu. Oba auta prezentują się rewelacyjnie! Czarny lakier został pięknie odświeżony i wypolerowany, dzięki czemu nabrał niesamowitej głębi oraz połysku. Samochody wyglądają elegancko i niemal jak nowe. Widać ogromną dbałość o szczegóły, zarówno na lakierze, jak i na felgach oraz we wnętrzu. Profesjonalne podejście, świetna jakość wykonania i efekt, który naprawdę robi wrażenie. Widać, że praca została wykonana z dużą starannością i pasją. Jestem bardzo zadowolony z usługi. Z czystym sumieniem polecam każdemu, kto chce zadbać o swój samochód i uzyskać efekt premium! Na pewno wrócę ponownie.",
    car: "Porsche Macan",
    photo: `${G}AABkmLdYSCaflQoqUQ4Q5yXxhqpmC89tbvNlqOl5lXzUqb2LIcZN35xcwIv8BpH2-l-jot_UOB-XBEc2T246RKgcQj6tOsa04Q8tP41Vj4PQjETK85Qt30WvakRvXGwZUrOweuTndWp8sojsibM0`,
    url: "https://maps.app.goo.gl/kRvdNYtDnY6dExB59",
    zoom: { scale: 1.12, origin: "0% 50%" },
  },
  {
    name: "Przemysław Grzesiek",
    date: "listopad 2026",
    text: "Bardzo ładnie chłopaki wyprowadzili zaniedbany lakier na moim autku! Szybko i porządnie ! Polecam !",
    car: "Ford Mustang",
    photo: `${G}AABkmLdwSOpgF_MOZwLGRQmTb_knera1YcXXyQAGcR3Nytk2fe3cZf648zywh5p10J6NLwktbv4yqfZ64baQJu4XWm342ChZr8mK04jCMuHCSSMGJGUZjZwrO7KNaCcfybnD9D2Hm2rlq3_TUaI`,
    url: "https://maps.app.goo.gl/JVQRpKzHbhHe7vmL7",
    zoom: { scale: 1.18, origin: "0% 0%" },
  },
];
