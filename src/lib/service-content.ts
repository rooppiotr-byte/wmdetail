export type ContentSection = { heading: string; paragraphs: string[] };
export type FaqItem = { q: string; a: string };
export type ServiceContent = { sections: ContentSection[]; faq: FaqItem[] };

import { describePrices, SERVICE_PRICE_IDS } from "@/lib/prices";

const BASE_CONTENT: Record<string, ServiceContent> = {
  "detailing-wnetrza": {
    sections: [
      {
        heading: "Na czym polega detailing wnętrza samochodu",
        paragraphs: [
          "Detailing wnętrza to znacznie więcej niż odkurzenie i przetarcie deski rozdzielczej. W WM Detail w Dąbrowie Górniczej czyścimy całą kabinę element po elemencie: fotele i kanapę, podsufitkę, boczki drzwi, dywaniki, plastiki, szczeliny przy konsoli i miejsca, do których zwykła myjnia nigdy nie sięga. Dobieramy środki do rodzaju materiału, bo inaczej pielęgnuje się skórę, a inaczej alcantarę, welur czy tworzywa sztuczne.",
          "Efekt to wnętrze, które nie tylko wygląda czysto, ale też przyjemnie pachnie i jest świeże w dotyku. Dezynfekcja ozonem pomaga usunąć nieprzyjemne zapachy, na przykład po paleniu, zwierzętach, jedzeniu czy zalegającej wilgoci.",
        ],
      },
      {
        heading: "Kiedy warto zrobić detailing wnętrza",
        paragraphs: [
          "Najczęściej klienci z Dąbrowy Górniczej, Sosnowca, Będzina i Katowic zgłaszają się po zimie, gdy w aucie zostaje sól i wilgoć, przed sprzedażą samochodu, po zakupie auta z drugiej ręki albo gdy w kabinie jeżdżą dzieci i zwierzęta. Czyste, zadbane wnętrze realnie poprawia wrażenie podczas sprzedaży, a na co dzień wpływa na komfort jazdy.",
          "Jeśli nie wiesz, jaki zakres będzie odpowiedni, wyślij zdjęcia wnętrza. Zaproponujemy wariant od podstawowego czyszczenia po kompleksowy pakiet z praniem tapicerki. Orientacyjne ceny znajdziesz w cenniku na stronie głównej.",
        ],
      },
    ],
    faq: [
      {
        q: "Ile trwa detailing wnętrza?",
        a: "Czas zależy od wielkości auta, stanu wnętrza i wybranego zakresu. Konkretny termin podajemy przy wycenie, po poznaniu stanu samochodu.",
      },
      {
        q: "Czy dezynfekcja ozonem usuwa zapachy?",
        a: "Ozonowanie pomaga neutralizować nieprzyjemne zapachy, ale najlepsze efekty daje w połączeniu z dokładnym czyszczeniem źródła zapachu, na przykład tapicerki. Po zabiegu wnętrze wietrzymy.",
      },
      {
        q: "Czy detailing wnętrza obejmuje pranie tapicerki?",
        a: "Pakiet Detailing Full obejmuje pranie tapicerki. Wariant podstawowy to odkurzanie, czyszczenie plastików i mycie szyb. Pranie tapicerki można też zamówić osobno.",
      },
    ],
  },
  "korekta-lakieru": {
    sections: [
      {
        heading: "Co usuwa korekta lakieru",
        paragraphs: [
          "Korekta to maszynowe polerowanie lakieru. Pad z pastą ściera cienką warstwę lakieru bezbarwnego, a razem z nią swirle (pajęczynki widoczne w słońcu), hologramy, drobne rysy i matowy nalot po utlenieniu. Kolor robi się głębszy i wraca połysk.",
          "Głęboką rysę, która przeszła przez lakier bezbarwny, zwykle da się zmniejszyć, ale nie zawsze usunąć bez lakiernika. Mówimy o tym przed rozpoczęciem pracy.",
        ],
      },
    ],
    faq: [
      {
        q: "Czy korekta lakieru usunie każdą rysę?",
        a: "Nie. Swirle, hologramy i płytkie rysy usuwamy albo wyraźnie zmniejszamy. Rysa, która przeszła przez lakier bezbarwny, może zostać częściowo widoczna. Ocenimy to po obejrzeniu auta.",
      },
      {
        q: "Czy polerowanie szkodzi lakierowi?",
        a: "Polerowanie zdejmuje cienką warstwę lakieru bezbarwnego. Dlatego siłę zabiegu dobieramy do stanu lakieru.",
      },
      {
        q: "Co zrobić po korekcie, żeby efekt został na dłużej?",
        a: "Zabezpieczyć lakier powłoką ceramiczną albo woskiem i myć auto ręcznie. Szczotki w myjni automatycznej mogą go znowu porysować.",
      },
    ],
  },
  "powloki-ceramiczne": {
    sections: [
      {
        heading: "Co daje powłoka ceramiczna",
        paragraphs: [
          "To cienka, twarda warstwa nakładana na lakier. Łączy się z jego powierzchnią, dzięki czemu woda i brud słabiej się trzymają, a mycie idzie łatwiej. Kolor wygląda głębiej, a lakier ma osłonę przed promieniowaniem UV, chemią, ptasimi odchodami i owadami.",
          "Przed odpryskami od kamieni i głębokimi rysami powłoka nie ochroni. Auto z powłoką nadal trzeba prawidłowo myć.",
        ],
      },
    ],
    faq: [
      {
        q: "Czy powłoka ceramiczna chroni przed zarysowaniami?",
        a: "Zwiększa odporność na drobne rysy. Głębokich rys i odprysków nie zatrzyma.",
      },
      {
        q: "Czy trzeba robić korektę lakieru przed powłoką?",
        a: "Najczęściej warto. Defekty, których nie usuniemy wcześniej, zostaną pod powłoką i będzie je widać. Zakres przygotowania ustalamy po obejrzeniu auta.",
      },
      {
        q: "Jak myć samochód z powłoką ceramiczną?",
        a: "Ręcznie, metodą dwóch wiader, środkiem o neutralnym pH i mikrofibrą. Szczotki w myjniach automatycznych mogą porysować lakier.",
      },
      {
        q: "Czy można nałożyć powłokę na nowe auto?",
        a: "Tak. Nowy lakier brudzi się od pierwszych dni, a po transporcie i przygotowaniu w salonie często ma drobne defekty, które lepiej poprawić przed aplikacją.",
      },
    ],
  },
  "pranie-tapicerki": {
    sections: [
      {
        heading: "Jak działa pranie ekstrakcyjne",
        paragraphs: [
          "Urządzenie wtłacza w tkaninę roztwór czyszczący i od razu odsysa go razem z brudem, więc materiał nie zostaje przemoczony. Tak usuwamy z tapicerki kurz, plamy, resztki jedzenia i zapachy, które w nią weszły.",
        ],
      },
    ],
    faq: [
      {
        q: "Czy pranie usunie każdą plamę?",
        a: "Większość plam da się usunąć albo wyraźnie rozjaśnić. Stare, wżarte zabrudzenia czasem zostają częściowo widoczne. Mówimy o tym przed rozpoczęciem pracy.",
      },
      {
        q: "Czy pranie tapicerki usuwa zapachy?",
        a: "Pomaga, bo wypłukuje z materiału to, co pachnie. Przy uporczywym zapachu można dołożyć ozonowanie wnętrza.",
      },
      {
        q: "Ile schnie tapicerka po praniu?",
        a: "To zależy od materiału i warunków. Po odbiorze auto warto porządnie wietrzyć.",
      },
    ],
  },
  "mycie-detailingowe": {
    sections: [
      {
        heading: "Czym różni się mycie detailingowe od zwykłego",
        paragraphs: [
          "Mycie detailingowe to bezpieczna, ręczna metoda, której celem jest dokładne umycie auta bez rysowania lakieru. Zaczynamy od pre washu i piany aktywnej, które rozpuszczają i zbierają największe zabrudzenia jeszcze przed dotknięciem karoserii. Następnie myjemy metodą dwóch wiader, aby brud nie wracał na lakier.",
          "Osobno czyścimy felgi, opony i wnęki drzwi, a na końcu osuszamy auto miękką microfibrą. Takie podejście ogranicza powstawanie swirli i drobnych rys, które zostawiają szczotki w automatycznych myjniach.",
        ],
      },
      {
        heading: "Dla kogo i jak często",
        paragraphs: [
          "Mycie detailingowe sprawdza się u osób, które dbają o stan lakieru, jeżdżą nowymi lub wartościowymi autami i chcą utrzymać efekt po korekcie lub aplikacji powłoki ceramicznej. W ofercie mamy również bezpieczne czyszczenie komory silnika.",
          "Częstotliwość zależy od eksploatacji auta i pory roku. Zimą, gdy na drogach jest sól, warto myć auto częściej. Mycie nie zastąpi korekty lakieru, bo usuwa zabrudzenia, a nie defekty w samej powłoce lakierniczej.",
        ],
      },
    ],
    faq: [
      {
        q: "Dlaczego nie warto myć auta w myjni ze szczotkami?",
        a: "Szczotki zbierają brud z wielu aut i mogą zostawiać na lakierze drobne rysy i swirle. Ręczne mycie detailingowe znacząco ogranicza to ryzyko.",
      },
      {
        q: "Czy mycie detailingowe obejmuje felgi i opony?",
        a: "Tak, obejmuje felgi, opony, wnęki drzwi, szyby oraz osuszanie. Zakres obejmuje też dressing opon.",
      },
      {
        q: "Czy mycie zastąpi korektę lakieru?",
        a: "Nie. Mycie usuwa zabrudzenia, natomiast rysy i hologramy w lakierze można usunąć tylko korektą.",
      },
    ],
  },
};

// Rozszerzenia treści (proces, dla kogo, dodatkowe FAQ). Ceny w FAQ są generowane z src/lib/prices.ts.
const EXTRA_CONTENT: Record<string, ServiceContent> = {
  "detailing-wnetrza": {
    sections: [
      {
        heading: "Jak wygląda nasza praca krok po kroku",
        paragraphs: [
          "Zaczynamy od oceny stanu kabiny i rozmowy o tym, co najbardziej Ci przeszkadza: plamy, zapach, osad na plastikach czy zniszczona skóra. Na tej podstawie wybieramy wariant usługi i środki dopasowane do materiałów w Twoim aucie.",
          "Następnie dokładnie odkurzamy wnętrze, czyścimy plastiki i miejsca trudno dostępne, myjemy szyby od środka, a w pakiecie Detailing Full wykonujemy także pranie tapicerki. Na życzenie dodajemy ozonowanie, które pomaga usunąć zapachy z całej kabiny.",
        ],
      },
      {
        heading: "Basic czy Full, który wariant wybrać",
        paragraphs: [
          "Detailing Basic to dobry wybór do regularnego utrzymania czystości: odkurzanie wnętrza, czyszczenie plastików i mycie szyb. Cena zależy od wielkości auta (S, M, L).",
          "Detailing Full polecamy, gdy wnętrze jest mocno zabrudzone, auto jest po zakupie z drugiej ręki albo przygotowujesz je do sprzedaży. Obejmuje kompleksowe czyszczenie wnętrza razem z praniem tapicerki. Jeśli masz wątpliwości, wyślij zdjęcia, a podpowiemy, co będzie wystarczające.",
        ],
      },
    ],
    faq: [
      {
        q: "Ile kosztuje detailing wnętrza w Dąbrowie Górniczej?",
        a: `Orientacyjne ceny: ${describePrices(SERVICE_PRICE_IDS["detailing-wnetrza"])}. Ostateczna cena zależy od wielkości auta i stanu wnętrza, a wycena jest bezpłatna.`,
      },
      {
        q: "Jak przygotować auto przed wizytą?",
        a: "Wystarczy wyjąć z wnętrza rzeczy osobiste, fotelik dziecięcy i większe przedmioty. Resztą zajmiemy się my. Jeśli w aucie są szczególne plamy lub zapachy, daj nam znać przy umawianiu terminu.",
      },
      {
        q: "Jak wygląda usuwanie zapachów z samochodu?",
        a: "Zaczynamy od źródła: mokrych dywaników, rozlanego napoju, sierści czy dymu w tapicerce. Czyścimy i pierzemy te miejsca, a potem możesz dołożyć ozonowanie wnętrza za 80 zł. Zawieszka zapachowa tylko przykryje problem.",
      },
    ],
  },
  "korekta-lakieru": {
    sections: [
      {
        heading: "Jak polerujemy lakier w WM Detail",
        paragraphs: [
          "Najpierw myjemy auto i oczyszczamy lakier, żeby resztki brudu nie porysowały go podczas pracy. Potem oglądamy defekty. Na tej podstawie wybieramy pad, pastę i liczbę etapów.",
          "Po polerowaniu usuwamy resztki pasty i sprawdzamy efekt w świetle, w którym widać pozostałe rysy.",
        ],
      },
      {
        heading: "Kiedy warto zrobić korektę",
        paragraphs: [
          "Gdy po myjniach szczotkowych zostały rysy, lakier zmatowiał, szykujesz auto do sprzedaży albo masz świeżo kupione używane. Korektę robi się też przed nałożeniem powłoki ceramicznej.",
        ],
      },
      {
        heading: "Likwidowanie zarysowań i renowacja lakieru",
        paragraphs: [
          "Płytkie zarysowania, swirle i matowy nalot usuwamy albo wyraźnie zmniejszamy maszynowym polerowaniem. Tak wygląda u nas renowacja lakieru. Rysy, która przeszła przez lakier bezbarwny, polerka w pełni nie schowa. Wyślij nam jej zdjęcie, a powiemy, czego się spodziewać.",
        ],
      },
    ],
    faq: [
      {
        q: "Ile kosztuje korekta lakieru w Dąbrowie Górniczej?",
        a: `${describePrices(SERVICE_PRICE_IDS["korekta-lakieru"])}. Ostateczna cena zależy od wielkości auta, stanu lakieru i liczby etapów, dlatego wyceniamy po obejrzeniu samochodu lub zdjęć.`,
      },
      {
        q: "Czym różni się korekta jednoetapowa od wieloetapowej?",
        a: "Jednoetapowa poprawia połysk i usuwa lekkie defekty. Wieloetapowa jest dla aut z wyraźniejszymi rysami. Wymaga więcej pracy, więc kosztuje więcej.",
      },
    ],
  },
  "powloki-ceramiczne": {
    sections: [
      {
        heading: "Jak nakładamy powłokę",
        paragraphs: [
          "Zaczynamy od dokładnego mycia i oczyszczenia lakieru. Jeśli lakier tego wymaga, robimy korektę. Potem odtłuszczamy powierzchnię i nakładamy powłokę element po elemencie, w kontrolowanych warunkach.",
          "Po aplikacji powłoka musi się utwardzić. Powiemy Ci, jak w tym czasie obchodzić się z autem i jak je później myć.",
        ],
      },
      {
        heading: "Powłoka na rok, 3 lata czy 5 lat",
        paragraphs: [
          "Dłuższa przewidywana trwałość to wyższa cena i dłuższa ochrona. Przy wyborze bierzemy pod uwagę, jak używasz auta, gdzie parkujesz i jakiego efektu oczekujesz. Możemy to omówić przez telefon albo przy samochodzie.",
        ],
      },
      {
        heading: "Zabezpieczenie lakieru: woskowanie czy powłoka ceramiczna?",
        paragraphs: [
          "Woskowanie samochodu to prostsze zabezpieczenie lakieru, które działa krócej. Powłoka ceramiczna wymaga więcej przygotowania i trzyma się dłużej. Mamy warianty na rok, 3 lata i 5 lat, od 800 zł. Cenę woskowania podajemy przy wycenie.",
        ],
      },
    ],
    faq: [
      {
        q: "Ile kosztuje powłoka ceramiczna w Dąbrowie Górniczej?",
        a: `${describePrices(SERVICE_PRICE_IDS["powloki-ceramiczne"])}. Cena zależy od wielkości auta i tego, ile pracy wymaga lakier przed aplikacją.`,
      },
      {
        q: "Czy powłoka ceramiczna ma wady?",
        a: "Nie chroni przed odpryskami ani głębokimi rysami i wymaga prawidłowego mycia.",
      },
    ],
  },
  "pranie-tapicerki": {
    sections: [
      {
        heading: "Pranie tapicerki krok po kroku",
        paragraphs: [
          "Odkurzamy wnętrze, oceniamy zabrudzenia, sprawdzamy rodzaj materiału i dobieramy do niego chemię. Plamy traktujemy punktowo, a potem pierzemy fotele i kanapę. W razie potrzeby także podsufitkę i dywaniki.",
        ],
      },
      {
        heading: "Tkanina i skóra",
        paragraphs: [
          "Tkaninę pierzemy ekstrakcyjnie. Skórę czyścimy innymi środkami, potem odżywiamy i impregnujemy. W cenniku to dwie osobne pozycje. Jeśli nie wiesz, z czego są Twoje fotele, wyślij zdjęcia.",
        ],
      },
      {
        heading: "Kiedy przyjechać na pranie",
        paragraphs: [
          "Gdy wozisz dzieci lub zwierzęta albo dużo jeździsz służbowo, a także przed sprzedażą auta i po zakupie używanego.",
        ],
      },
    ],
    faq: [
      {
        q: "Ile kosztuje pranie tapicerki samochodowej w Dąbrowie Górniczej?",
        a: `${describePrices(SERVICE_PRICE_IDS["pranie-tapicerki"])}. Cena zależy od zakresu prac i stanu tapicerki, a wycena jest bezpłatna.`,
      },
      {
        q: "Czy da się wyczyścić fotelik dziecięcy?",
        a: "Tak, o ile pozwala na to materiał. Przy umawianiu terminu podaj markę i model.",
      },
    ],
  },
  "mycie-detailingowe": {
    sections: [
      {
        heading: "Co obejmuje mycie detailingowe w WM Detail",
        paragraphs: [
          "Mycie zaczynamy od pre washu, który rozpuszcza i usuwa największe zabrudzenia bez dotykania lakieru. Następnie myjemy auto ręcznie metodą dwóch wiader, osobno czyścimy felgi i opony, a na końcu osuszamy karoserię i wykonujemy dressing opon.",
          "Cena zależy od wielkości samochodu (S, M, L). Jeśli auto jest bardzo brudne lub ma specyficzne wymagania, uwzględniamy to w wycenie.",
        ],
      },
      {
        heading: "Mycie komory silnika",
        paragraphs: [
          "Osobną usługą jest bezpieczne czyszczenie komory silnika połączone z konserwacją plastików. Wykonujemy je ostrożnie, z zabezpieczeniem wrażliwych elementów, aby usunąć brud i oleiste zacieki.",
          "Czysta komora silnika poprawia wygląd auta przy otwartej masce, ułatwia wykrycie ewentualnych wycieków i dobrze wpływa na wrażenie podczas sprzedaży samochodu.",
        ],
      },
      {
        heading: "Myjnia ręczna w Dąbrowie Górniczej a mycie detailingowe",
        paragraphs: [
          "Myjnia bezdotykowa spłukuje głównie luźny brud, a film drogowy zwykle zostaje na lakierze. Mycie detailingowe ma przywrócić autu idealną czystość. Myjemy ręcznie: najpierw pre wash, potem mycie na dwa wiadra, osobno felgi i opony, a na koniec osuszanie i dressing opon. Cena zależy od wielkości auta: S 150 zł, M 180 zł, L 220 zł.",
        ],
      },
    ],
    faq: [
      {
        q: "Ile kosztuje mycie detailingowe w Dąbrowie Górniczej?",
        a: `Orientacyjne ceny: ${describePrices(SERVICE_PRICE_IDS["mycie-detailingowe"])}. Cena zależy od wielkości auta (S, M, L) i jego stanu.`,
      },
      {
        q: "Czy mogę umówić samo mycie komory silnika?",
        a: "Tak, mycie komory silnika można zamówić osobno albo razem z myciem detailingowym.",
      },
    ],
  },
};

function mergeContent(): Record<string, ServiceContent> {
  const result: Record<string, ServiceContent> = {};
  for (const slug of Object.keys(BASE_CONTENT)) {
    const base = BASE_CONTENT[slug];
    const extra = EXTRA_CONTENT[slug];
    result[slug] = extra
      ? { sections: [...base.sections, ...extra.sections], faq: [...extra.faq.slice(0, 1), ...base.faq, ...extra.faq.slice(1)] }
      : base;
  }
  return result;
}

export const SERVICE_CONTENT: Record<string, ServiceContent> = mergeContent();
