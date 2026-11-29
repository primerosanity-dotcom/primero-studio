/**
 * Landing-page copy for each single service (/uslugi/<slug>).
 *
 * Price and duration are NOT written here — they come from Sanity (or the
 * bundled fallback) so a price change in Studio updates the page, its
 * meta description, its FAQ and its structured data in one go.
 *
 * Keyed by the service slug. A service that exists in Sanity but has no entry
 * here still gets a page, built from its title and description alone.
 *
 * Copy rule: describe the trade honestly. No product brands, warranty terms or
 * durability numbers the studio has not stated itself.
 */
export type ServicePage = {
  /** Visible H1 — the phrase people actually search for, plus the city. */
  h1: string;
  /** <title>, under ~60 characters including the brand suffix. */
  metaTitle: string;
  /** Meta description without the price — the price is appended at runtime. */
  metaDescription: string;
  /** Two or three short paragraphs under the heading. */
  intro: string[];
  /** "Co obejmuje usługa" checklist. */
  includes: string[];
  /** "Kiedy warto" — the situations this service answers. */
  when: string[];
  /** Packages (by slug) that already contain this service. */
  packages: string[];
  /** Extra questions; price and duration questions are generated. */
  faq: { q: string; a: string }[];
  /** Other services worth linking from this page. */
  related: string[];
};

export const SERVICE_PAGES: Record<string, ServicePage> = {
  "mycie-detailingowe": {
    h1: "Mycie detailingowe w Łodzi",
    metaTitle: "Mycie detailingowe Łódź — ręczne mycie auta",
    metaDescription:
      "Ręczne, dwufazowe mycie detailingowe w Łodzi — bezpieczne dla lakieru, z czyszczeniem felg, ręcznym suszeniem i woskiem w płynie.",
    intro: [
      "Mycie detailingowe to ręczne mycie auta wykonywane tak, żeby nie zostawiać na lakierze rys i swirli, które powstają na szczotkach automatycznych myjni.",
      "Pracujemy metodą dwufazową: najpierw piana aktywna rozpuszcza i zmiękcza brud, dopiero potem lakier myjemy rękawicą. Felgi czyścimy osobnymi narzędziami, a auto suszymy ręcznie i zabezpieczamy woskiem w płynie.",
    ],
    includes: [
      "Dwufazowe mycie karoserii",
      "Czyszczenie felg",
      "Bezpieczne, ręczne suszenie",
      "Wosk w płynie dla połysku i krótkotrwałej ochrony",
    ],
    when: [
      "Regularna pielęgnacja auta używanego na co dzień",
      "Auto po zimie, z solą drogową i osadem na lakierze",
      "Lakier z powłoką ceramiczną lub woskiem, który chcesz myć bezpiecznie",
      "Przed sprzedażą auta lub ważnym wyjazdem",
    ],
    packages: [
      "mycie-wnetrze",
      "ochrona-na-zime",
      "polerowanie-wosk",
      "polerowanie-ceramika-1-rok",
    ],
    faq: [
      {
        q: "Czym mycie detailingowe różni się od myjni automatycznej?",
        a: "Na myjni automatycznej szczotki przesuwają brud po lakierze i z czasem zostawiają na nim drobne rysy (swirle). Przy myciu detailingowym brud najpierw zmiękcza piana, a lakier myjemy ręcznie, bezpiecznymi rękawicami — dzięki temu połysk nie matowieje z każdym myciem.",
      },
      {
        q: "Czy mycie detailingowe jest bezpieczne dla powłoki ceramicznej?",
        a: "Tak — to właśnie zalecany sposób mycia auta z powłoką ceramiczną lub woskiem. Używamy chemii, która nie osłabia warstwy ochronnej.",
      },
    ],
    related: ["twardy-wosk", "usuwanie-smoly", "pranie-podsufitki"],
  },

  polerowanie: {
    h1: "Polerowanie lakieru w Łodzi",
    metaTitle: "Polerowanie lakieru Łódź — polerka i korekta",
    metaDescription:
      "Polerowanie i korekta lakieru w Łodzi — usuwamy zmatowienia, swirle i drobne rysy, przywracając głębię koloru i połysk.",
    intro: [
      "Z czasem każdy lakier matowieje: myjnie automatyczne, piasek i niewłaściwe mycie zostawiają na nim siatkę drobnych rys (swirli), które najlepiej widać w słońcu. Mycie tego nie cofnie — potrzebne jest polerowanie.",
      "Polerka samochodowa, czyli korekta lakieru, polega na maszynowym zebraniu cienkiej warstwy lakieru bezbarwnego razem z rysami. Pracujemy po pełnym myciu i dekontaminacji, element po elemencie.",
      "Polerowanie jednoetapowe usuwa większość drobnych rys i zmatowień. Przy mocniej zniszczonym lakierze lepiej sprawdzi się polerowanie dwuetapowe — doradzimy po obejrzeniu auta.",
    ],
    includes: [
      "Mycie i dekontaminacja przed korektą",
      "Maszynowe polerowanie karoserii",
      "Usunięcie zmatowień, swirli i drobnych rys",
      "Przywrócenie głębi koloru i połysku",
    ],
    when: [
      "Lakier matowy, bez głębi koloru",
      "Widoczne swirle i rysy w słońcu",
      "Przygotowanie lakieru pod powłokę ceramiczną",
      "Odświeżenie auta przed sprzedażą",
    ],
    packages: [
      "polerowanie-wosk",
      "polerowanie-ceramika-1-rok",
      "polerowanie-ceramika-3-lata",
      "polerowanie-ceramika-5-lat",
    ],
    faq: [
      {
        q: "Czy polerowanie usunie każdą rysę?",
        a: "Polerowanie usuwa rysy, które nie przeszły przez warstwę lakieru bezbarwnego — swirle, zmatowienia i drobne zarysowania. Głębokie rysy, wyczuwalne paznokciem, można zwykle tylko złagodzić. Ocenimy to na miejscu, zanim zaczniemy pracę.",
      },
      {
        q: "Co zrobić z lakierem po polerowaniu?",
        a: "Wypolerowany lakier warto zabezpieczyć — twardym woskiem albo powłoką ceramiczną. Bez zabezpieczenia efekt zacznie znikać przy kolejnych myciach.",
      },
    ],
    related: ["polerowanie-dwuetapowe", "polerowanie-punktowe", "twardy-wosk"],
  },

  "powloka-ceramiczna": {
    h1: "Powłoka ceramiczna w Łodzi",
    metaTitle: "Powłoka ceramiczna Łódź — ceramika na lakier",
    metaDescription:
      "Powłoka ceramiczna na lakier w Łodzi bez polerowania — dla aut do 1 roku z lakierem w bardzo dobrym stanie. Długotrwała ochrona i efekt hydrofobowy.",
    intro: [
      "Powłoka ceramiczna to twarda, przezroczysta warstwa ochronna, która wiąże się z lakierem. Chroni go przed promieniowaniem UV, solą drogową i zanieczyszczeniami, nadaje głęboki połysk i silny efekt hydrofobowy — woda i brud spływają z karoserii, a auto łatwiej utrzymać w czystości.",
      "Ceramika jest tak dobra, jak lakier, na który ją nakładamy: zamyka pod sobą jego stan. Bez polerowania nakładamy ją tylko na auta do 1 roku, których lakier jest w bardzo dobrym stanie. Starsze auta zabezpieczamy w pakietach z polerowaniem i ceramiką na 1, 3 lub 5 lat.",
    ],
    includes: [
      "Mycie detailingowe i dekontaminacja lakieru",
      "Odtłuszczenie lakieru przed aplikacją",
      "Aplikacja powłoki ceramicznej",
      "Czas na utwardzenie powłoki w studiu",
    ],
    when: [
      "Nowe auto (do 1 roku), które chcesz zabezpieczyć od początku",
      "Lakier w bardzo dobrym stanie, bez swirli i zmatowień",
      "Chcesz rzadziej i łatwiej myć auto",
    ],
    packages: [
      "polerowanie-ceramika-1-rok",
      "ochrona-nowego-auta",
      "polerowanie-ceramika-3-lata",
      "polerowanie-ceramika-5-lat",
    ],
    faq: [
      {
        q: "Wosk czy powłoka ceramiczna — co wybrać?",
        a: "Twardy wosk daje piękny połysk i trzyma zwykle do roku, zależnie od eksploatacji. Powłoka ceramiczna jest twardsza i trwalsza — oferujemy ją z gwarancją 1, 3 lub 5 lat. Jeśli zależy Ci na długiej ochronie, wybierz ceramikę.",
      },
      {
        q: "Czy przed ceramiką trzeba polerować lakier?",
        a: "Powłoka utrwala stan lakieru, który jest pod nią — razem ze swirlami i zmatowieniami. Dlatego w pakietach z ceramiką polerowanie jest częścią usługi. Bez polerowania nakładamy ceramikę tylko na auta do 1 roku z lakierem w bardzo dobrym stanie — ocenimy to i doradzimy uczciwie.",
      },
      {
        q: "Jak myć auto z powłoką ceramiczną?",
        a: "Najlepiej ręcznie, metodą dwufazową — tak jak przy myciu detailingowym. Unikaj myjni szczotkowych, które rysują lakier niezależnie od zabezpieczenia.",
      },
    ],
    related: ["ceramika-szyby", "ceramika-felgi", "polerowanie"],
  },

  "twardy-wosk": {
    h1: "Woskowanie samochodu w Łodzi",
    metaTitle: "Woskowanie samochodu Łódź — twardy wosk",
    metaDescription:
      "Twardy wosk na lakier w Łodzi — głęboki połysk, efekt hydrofobowy i ochrona przed warunkami zewnętrznymi. Nakładany po dekontaminacji.",
    intro: [
      "Twardy wosk to klasyczne zabezpieczenie lakieru. Daje ciepły, głęboki połysk, sprawia, że woda perli się na karoserii, i chroni lakier przed brudem, solą i owadami. W tej usłudze łączymy go z myciem detailingowym.",
      "Wosk nakładamy na czysty, zdekontaminowany lakier — tylko wtedy dobrze się z nim wiąże. To dobre rozwiązanie dla osób, które chcą regularnie odświeżać ochronę, zamiast od razu decydować się na ceramikę.",
    ],
    includes: [
      "Mycie detailingowe",
      "Ręczna aplikacja twardego wosku",
      "Efekt hydrofobowy i głęboki połysk",
      "Wykonywany po dekontaminacji lakieru",
    ],
    when: [
      "Sezonowa ochrona lakieru przed zimą lub latem",
      "Zabezpieczenie lakieru po polerowaniu",
      "Alternatywa dla ceramiki przy mniejszym budżecie",
    ],
    packages: ["ochrona-na-zime", "polerowanie-wosk"],
    faq: [
      {
        q: "Jak często woskować auto?",
        a: "Twardy wosk Soft99 trzyma zwykle do roku — ile dokładnie, zależy od eksploatacji: jak często i czym myjesz auto, ile jeździsz zimą po soli. Najlepiej odnawiać go przed zimą.",
      },
    ],
    related: ["mycie-detailingowe", "usuwanie-smoly", "powloka-ceramiczna"],
  },

  antideszcz: {
    h1: "Niewidzialna wycieraczka (antydeszcz) w Łodzi",
    metaTitle: "Niewidzialna wycieraczka Łódź — antydeszcz",
    metaDescription:
      "Niewidzialna wycieraczka, czyli hydrofobowa powłoka antydeszcz na przednią szybę w Łodzi — woda spływa z szyby podczas jazdy, a widoczność w deszczu jest wyraźnie lepsza.",
    intro: [
      "Powłoka antydeszcz, nazywana „niewidzialną wycieraczką”, to hydrofobowa warstwa na szybę. Woda nie rozlewa się po szkle, tylko zbiera w krople, które podczas jazdy zdmuchuje pęd powietrza.",
      "W deszczu widzisz wyraźniej, rzadziej używasz wycieraczek, a zimą łatwiej usunąć z szyby lód i szron. Powłokę nakładamy na dokładnie oczyszczone szkło.",
    ],
    includes: [
      "Dokładne oczyszczenie szyby",
      "Aplikacja hydrofobowej powłoki",
      "Efekt „niewidzialnej wycieraczki”",
    ],
    when: [
      "Częsta jazda w deszczu lub po trasie",
      "Gorsza widoczność w nocy przy mokrej nawierzchni",
      "Uzupełnienie powłoki ceramicznej na lakierze",
    ],
    packages: [
      "ochrona-na-zime",
      "polerowanie-wosk",
      "polerowanie-ceramika-1-rok",
      "polerowanie-ceramika-3-lata",
    ],
    faq: [],
    related: ["ceramika-szyby", "mycie-detailingowe", "twardy-wosk"],
  },

  "usuwanie-wgniecen": {
    h1: "Usuwanie wgnieceń bez lakierowania (PDR) w Łodzi",
    metaTitle: "Usuwanie wgnieceń PDR Łódź",
    metaDescription:
      "Usuwanie wgnieceń bez lakierowania metodą PDR w Łodzi — po parkingu, gradzie i drobnych stłuczkach. Fabryczny lakier zostaje, bez szpachli.",
    intro: [
      "PDR (Paintless Dent Repair) to usuwanie wgnieceń bez lakierowania. Blachę wypychamy od środka specjalnymi narzędziami albo wyciągamy z zewnątrz na klejonych uchwytach, aż wróci do pierwotnego kształtu.",
      "Nie szlifujemy, nie szpachlujemy i nie lakierujemy, więc na elemencie zostaje fabryczny lakier, bez różnicy koloru i śladów naprawy. Auto nie traci na wartości, jak po wizycie u lakiernika.",
    ],
    includes: [
      "Bezpłatne oględziny i ocena, czy wgniecenie da się usunąć metodą PDR",
      "Usunięcie wgniecenia bez szpachli i lakierowania",
      "Kontrola efektu w świetle",
    ],
    when: [
      "Wgniecenie po drzwiach innego auta na parkingu",
      "Szkoda gradowa na masce, dachu lub klapie",
      "Wgniecenie po uderzeniu wózkiem, piłką albo gałęzią",
      "Przed sprzedażą auta, gdy nie chcesz lakierować elementu",
    ],
    packages: [],
    faq: [
      {
        q: "Jakie wgniecenia da się usunąć metodą PDR?",
        a: "Najlepiej wgniecenia płytkie i średnie, w których lakier nie jest pęknięty: po drzwiach innego auta, po gradzie, po uderzeniu wózkiem czy piłką. Dużo zależy od miejsca — do wgniecenia trzeba dostać się narzędziem od środka albo przykleić uchwyt z zewnątrz.",
      },
      {
        q: "Kiedy PDR nie pomoże?",
        a: "Gdy lakier w miejscu wgniecenia pękł albo odprysnął, gdy blacha jest mocno rozciągnięta albo załamana na ostrej krawędzi oraz gdy element był wcześniej szpachlowany. Wtedy potrzebny jest lakiernik — powiemy to uczciwie przy oględzinach.",
      },
      {
        q: "Czy po naprawie będzie widać ślad?",
        a: "Przy wgnieceniach, które kwalifikują się do PDR, zwykle nie — blacha wraca do kształtu, a fabryczny lakier zostaje nietknięty, bez różnicy koloru. Przy oględzinach powiemy, jakiego efektu możesz się spodziewać przy Twoim wgnieceniu.",
      },
      {
        q: "Ile trwa usuwanie wgnieceń?",
        a: "To zależy od liczby, wielkości i miejsca wgnieceń — inaczej wygląda jedno wgniecenie w drzwiach, a inaczej cała maska po gradzie. Dokładny czas podamy po oględzinach.",
      },
    ],
    related: ["polerowanie-punktowe", "polerowanie", "mycie-detailingowe"],
  },
  "polerowanie-reflektorow": {
    h1: "Polerowanie lamp i regeneracja reflektorów w Łodzi",
    metaTitle: "Polerowanie lamp i reflektorów Łódź",
    metaDescription:
      "Polerowanie lamp i regeneracja reflektorów w Łodzi: usuwamy zmatowienie i zażółcenie kloszy. Reflektory znów są przejrzyste, a światło na drodze lepsze.",
    intro: [
      "Plastikowe klosze reflektorów z czasem matowieją i żółkną od słońca, piasku i myjni. Auto wygląda przez to na starsze, a światło na drodze jest słabsze.",
      "Polerowanie lamp, nazywane też regeneracją reflektorów, polega na zebraniu zniszczonej warstwy klosza i wypolerowaniu go do przejrzystości. Pracujemy maszynowo, a lakier wokół lamp zabezpieczamy taśmą.",
      "Po polerowaniu reflektory można dodatkowo okleić przezroczystą folią ochronną PPF, która chroni klosze przed odpryskami.",
    ],
    includes: [
      "Oględziny kloszy i ocena stopnia zmatowienia",
      "Zabezpieczenie lakieru wokół lamp taśmą",
      "Maszynowe polerowanie kloszy (para reflektorów)",
      "Kontrola efektu w świetle",
    ],
    when: [
      "Żółte, matowe reflektory",
      "Słabe światło nocą",
      "Odświeżenie auta przed sprzedażą",
      "Po zakupie używanego auta",
    ],
    packages: ["auto-do-sprzedazy", "pelny-detailing"],
    faq: [
      {
        q: "Czym różni się polerowanie lamp od regeneracji reflektorów?",
        a: "To ta sama usługa pod różnymi nazwami. W obu przypadkach usuwamy zmatowioną i pożółkłą warstwę klosza i polerujemy go do przejrzystości.",
      },
      {
        q: "Czy reflektory można zabezpieczyć po polerowaniu?",
        a: "Tak. Wypolerowane klosze możemy okleić przezroczystą folią ochronną PPF, która przyjmuje na siebie odpryski i drobne rysy.",
      },
    ],
    related: ["folia-ppf", "polerowanie-punktowe", "polerowanie-wnetrza"],
  },
  "komora-silnika": {
    h1: "Mycie silnika i detailing komory silnika w Łodzi",
    metaTitle: "Mycie silnika Łódź — detailing komory silnika",
    metaDescription:
      "Mycie silnika i czyszczenie komory silnika w Łodzi: usuwamy kurz, osady i zabrudzenia olejowe, a plastiki i gumy zabezpieczamy.",
    intro: [
      "Komora silnika zbiera kurz, liście, sól i osady z oleju. Brudny silnik trudniej obejrzeć, a przy sprzedaży auta od razu rzuca się w oczy.",
      "Najpierw osłaniamy wrażliwe elementy, potem czyścimy komorę z kurzu, osadów i zabrudzeń olejowych, a na koniec osuszamy ją i zabezpieczamy plastiki oraz gumy.",
    ],
    includes: [
      "Osłonięcie wrażliwych elementów",
      "Czyszczenie komory silnika z kurzu i osadów",
      "Usunięcie zabrudzeń olejowych",
      "Zabezpieczenie plastików i gum",
    ],
    when: [
      "Przed sprzedażą auta",
      "Komora silnika brudna po zimie",
      "Po zakupie używanego auta",
      "Przy pełnym detailingu auta",
    ],
    packages: ["pelny-detailing"],
    faq: [
      {
        q: "Czy mycie silnika jest bezpieczne?",
        a: "Tak, jeśli robi się je ostrożnie. Osłaniamy wrażliwe elementy, nie kierujemy mocnego strumienia wody na elektronikę i dokładnie osuszamy komorę.",
      },
      {
        q: "Czy usuniecie zabrudzenia z oleju?",
        a: "Tak, osady i zabrudzenia olejowe usuwamy odpowiednią chemią. Jeśli olej stale się pojawia, warto sprawdzić u mechanika, skąd jest wyciek.",
      },
    ],
    related: ["mycie-detailingowe", "polerowanie-reflektorow", "usuwanie-smoly"],
  },
  "folia-ppf": {
    h1: "Folia ochronna PPF na reflektory, klamki i progi w Łodzi",
    metaTitle: "Folia ochronna PPF Łódź — reflektory, progi",
    metaDescription:
      "Folia ochronna PPF w Łodzi na miejsca, które niszczą się najszybciej: reflektory, wnęki pod klamkami, progi i błyszczące elementy wnętrza.",
    intro: [
      "Niektóre miejsca w aucie niszczą się szybciej niż reszta: wnęki pod klamkami rysują paznokcie i klucze, progi ocierają buty, reflektory łapią odpryski, a błyszczące plastiki w kabinie rysują się nawet od ściereczki.",
      "Na takie elementy kładziemy przezroczystą folię ochronną PPF. Jest praktycznie niewidoczna i przyjmuje na siebie rysy i otarcia, które inaczej trafiłyby w lakier albo plastik.",
      "Oklejamy wybrane elementy, tam gdzie folia daje najwięcej. Co warto okleić w Twoim aucie, doradzimy przy oględzinach.",
    ],
    includes: [
      "Oczyszczenie i przygotowanie powierzchni",
      "Docięcie folii do elementu",
      "Aplikacja folii PPF na wybrane elementy",
      "Kontrola krawędzi i efektu",
    ],
    when: [
      "Nowe auto, które chcesz chronić od początku",
      "Wnęki pod klamkami z rysami od paznokci",
      "Progi ocierane przy wsiadaniu",
      "Reflektory po polerowaniu",
      "Błyszczące elementy wnętrza, które łatwo się rysują",
    ],
    packages: [],
    faq: [
      {
        q: "Na jakie elementy kładziecie folię PPF?",
        a: "Najczęściej na reflektory, wnęki pod klamkami, progi i błyszczące elementy wnętrza, na przykład listwy czy konsolę. Przy oględzinach doradzimy, co warto okleić w Twoim aucie.",
      },
      {
        q: "Czy folię widać?",
        a: "Folia jest przezroczysta i na dobrze przygotowanej powierzchni praktycznie jej nie widać.",
      },
    ],
    related: ["polerowanie-reflektorow", "polerowanie-wnetrza", "powloka-ceramiczna"],
  },
  "polerowanie-wnetrza": {
    h1: "Polerowanie piano black i elementów wnętrza w Łodzi",
    metaTitle: "Polerowanie piano black i wnętrza Łódź",
    metaDescription:
      "Polerowanie piano black i błyszczących elementów wnętrza w Łodzi: listwy drzwi, konsola i ramki ekranu. Usuwamy rysy i przywracamy połysk.",
    intro: [
      "Błyszczące plastiki w kabinie (piano black) — listwy drzwi, konsola środkowa i ramki ekranu — rysują się od kluczy, pierścionków, a nawet od zwykłej ściereczki. Po kilku latach zamiast lustrzanej czerni widać siatkę rys i zmatowienia.",
      "Polerujemy te elementy maszynowo, delikatnymi padami i pastami do tworzyw, na niskich obrotach, żeby nie przegrzać plastiku. Rysy znikają, a powierzchnia znów wygląda jak w nowym aucie.",
    ],
    includes: [
      "Oględziny elementów i ocena, które rysy da się usunąć",
      "Dokładne oczyszczenie i zabezpieczenie taśmą sąsiednich powierzchni",
      "Maszynowe polerowanie błyszczących listew, konsoli i dekorów",
      "Kontrola efektu w świetle",
    ],
    when: [
      "Listwy i konsola w siatce rys i zmatowień",
      "Po zakupie używanego auta, żeby wnętrze wyglądało świeżo",
      "Przed sprzedażą auta — wnętrze robi pierwsze wrażenie",
    ],
    packages: [],
    faq: [
      {
        q: "Jakie elementy wnętrza polerujecie?",
        a: "Błyszczące elementy z tworzywa: listwy drzwi, konsolę środkową, ramki ekranu i dekory. Przy oględzinach pokażemy, co da się wypolerować w Twoim aucie.",
      },
      {
        q: "Czy da się usunąć wszystkie rysy?",
        a: "Mikrorysy i zmatowienia zwykle znikają całkowicie. Głębokie rysy, wyczuwalne paznokciem, da się mocno spłycić, ale nie zawsze usunąć w 100% — powiemy to uczciwie, zanim zaczniemy.",
      },
      {
        q: "Czy polerowanie nie zniszczy plastiku?",
        a: "Nie. Pracujemy delikatnymi padami i pastami do tworzyw, na niskich obrotach, i pilnujemy temperatury elementu. Sąsiednie powierzchnie zabezpieczamy taśmą.",
      },
      {
        q: "Jak dbać o wypolerowane elementy?",
        a: "Przecieraj je tylko czystą, miękką mikrofibrą, bez suchego kurzu i papierowych ręczników. Nie kładź na nich kluczy ani telefonu — to najczęstsze źródło nowych rys.",
      },
    ],
    related: ["impregnacja-skory", "pranie-podsufitki", "polerowanie-reflektorow"],
  },
};

/**
 * Search names for services that have no full landing copy above: only the
 * <title> and the H1 change, the price-list name in Sanity stays as it is.
 * Each H1 ends with "w Łodzi" (the page builds "… w pakiecie" from it).
 */
export const SERVICE_SEO: Record<string, { h1: string; metaTitle: string }> = {
  "ceramika-felgi": {
    h1: "Zabezpieczenie felg powłoką ceramiczną w Łodzi",
    metaTitle: "Zabezpieczenie felg Łódź — ceramika na felgi",
  },
  "pranie-podsufitki": {
    h1: "Pranie i czyszczenie podsufitki w Łodzi",
    metaTitle: "Pranie i czyszczenie podsufitki Łódź",
  },
  "usuwanie-smoly": {
    h1: "Usuwanie smoły i dekontaminacja lakieru w Łodzi",
    metaTitle: "Usuwanie smoły i dekontaminacja lakieru Łódź",
  },
  "polerowanie-punktowe": {
    h1: "Usuwanie rys z lakieru — polerowanie punktowe w Łodzi",
    metaTitle: "Usuwanie rys z lakieru Łódź",
  },
  "polerowanie-dwuetapowe": {
    h1: "Korekta lakieru — polerowanie dwuetapowe w Łodzi",
    metaTitle: "Korekta lakieru Łódź — polerowanie dwuetapowe",
  },
};
