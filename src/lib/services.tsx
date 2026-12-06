import type { ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServicePrices } from "@/components/ServicePrices";
import { AREA_SERVED, BUSINESS, SITE_URL } from "@/lib/site";
import { SERVICE_CONTENT } from "@/lib/service-content";
import { offersFor, pricesForService } from "@/lib/prices";
import servicePolish from "@/assets/lucid-air-pure-detailing-kompleksowy.webp";
import serviceInterior from "@/assets/lucyna-gt-srodek-nastrone.webp";
import serviceCeramic from "@/assets/lucid-air-detailing-korekta-ceramika.webp";
import lucidInterior from "@/assets/lucyna-gt-srodek-nastrone.webp";
import audiA3Mycie from "@/assets/mycie-detailingowe-audia3.webp";
import lucidAirPure from "@/assets/detailing-samochodu-lucid-air.webp";
import audiEtronMycie from "@/assets/mycie-zewnetrzne-audi.webp";
import detailingCupra from "@/assets/detailing-cupra.webp";
import detailingLucid from "@/assets/detailing-lucid.webp";
import mycieKomora from "@/assets/mycie-komora.webp";
import mycieLucidGt from "@/assets/mycie-lucidgt.webp";
import wizytowkaWmDetail from "@/assets/wizytowka-wmdetail.webp";
import polerka from "@/assets/korekta-lakieru-polerka.webp";
import praniefotel from "@/assets/pranie-tapicerki-fotel-lucid.webp";
import mycieDreamEdition from "@/assets/mycie-reczne-lucid-air-dream-edition.webp";
import polerowanieTouring from "@/assets/polerowanie-lakieru-lucid-air-touring.webp";
import wnetrzeLucidGt from "@/assets/detailing-wnetrza-lucid-air-grand-touring.webp";
import tapicerkaAudiA3 from "@/assets/pranie-tapicerki-audi-a3-8p.webp";
import fotelXpeng from "@/assets/pranie-foteli-xpeng-g9.webp";
import fotelLucidGt from "@/assets/pranie-skorzanych-foteli-lucid-gt.webp";
import mycieCupra from "@/assets/mycie-zewnetrzne-cupra-born.webp";

type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  position?: string;
};

type ServiceMeta = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  h1: string;
  intro: string;
  bullets: string[];
  image: string;
  imagePosition?: string;
  alt: string;
  gallery: GalleryImage[];
};

export const ALL_SERVICES: ServiceMeta[] = [
  {
    slug: "detailing-wnetrza",
    title: "Detailing wnętrza",
    metaTitle: "Detailing wnętrza auta Dąbrowa Górnicza | WM Detail",
    description: "Detailing wnętrza auta w Dąbrowie Górniczej od 150 zł: pranie tapicerki, czyszczenie skóry, ozonowanie. Bezpłatna wycena.",
    h1: "Detailing wnętrza samochodu — Dąbrowa Górnicza",
    intro: "Kompleksowe czyszczenie kabiny: tapicerka, skóra, plastiki, podsufitka i wykończenia. Dezynfekcja ozonem usuwa nieprzyjemne zapachy.",
    bullets: ["Pranie tapicerki materiałowej i welurowej", "Czyszczenie i pielęgnacja skóry", "Detailing plastików i wykończeń", "Dezynfekcja ozonem", "Mycie szyb od wewnątrz"],
    image: lucidInterior,
    alt: "Wnętrze Lucida Grand Touring po detailingu w WM Detail w Dąbrowie Górniczej",
    gallery: [
  {
    src: detailingCupra,
    alt: "Wnętrze Cupry po detailingu w WM Detail",
    caption: "Cupra — kompleksowy detailing wewnętrzny",
  },
  {
    src: detailingLucid,
    alt: "Wnętrze Lucid Air po detailingu w WM Detail",
    caption: "Lucid Air — pielęgnacja wnętrza i elementów wykończeniowych",
  },
  {
    src: serviceInterior,
    alt: "Wnętrze samochodu po detailingu w WM Detail w Dąbrowie Górniczej",
    caption: "Detailing wewnętrzny — dokładne czyszczenie kabiny i wykończeń",
  },
  {
    src: wnetrzeLucidGt,
    alt: "Wnętrze Lucida Air Grand Touring po detailingu wewnętrznym i praniu foteli w WM Detail",
    caption: "Lucid Air Grand Touring: detailing wewnętrzny i pranie foteli",
    position: "50% 55%",
  },
  {
    src: tapicerkaAudiA3,
    alt: "Wnętrze Audi A3 8P po detailingu wewnętrznym i praniu foteli w WM Detail",
    caption: "Audi A3 8P: detailing wewnętrzny i pranie foteli",
    position: "50% 60%",
  },
],
    
  },
  {
    slug: "korekta-lakieru",
    title: "Korekta lakieru",
    metaTitle: "Korekta i polerowanie lakieru Dąbrowa Górnicza | WM Detail",
    description: "Korekta i polerowanie lakieru w Dąbrowie Górniczej od 800 zł. Usuwamy swirle, hologramy i drobne rysy. Bezpłatna wycena.",
    h1: "Korekta i polerowanie lakieru w Dąbrowie Górniczej",
    intro: "Polerujemy lakier maszynowo, żeby usunąć swirle, hologramy, drobne rysy i zmatowienia. Zakres dobieramy do stanu lakieru.",
    bullets: ["Ocena stanu lakieru", "Jedno- lub wieloetapowa korekta", "Usuwanie rys i hologramów", "Lustrzane wykończenie", "Przygotowanie pod powłokę ceramiczną"],
    image: polerka,
    alt: "Korekta lakieru maszynową polerką — WM Detail Dąbrowa Górnicza",
    gallery: [
      { src: polerka, alt: "Maszynowe polerowanie lakieru w studio WM Detail", caption: "Polerowanie maszynowe w naszym studiu" },
      { src: lucidAirPure, alt: "Czarny Lucid Air Pure po korekcie lakieru w WM Detail w Dąbrowie Górniczej", caption: "Lucid Air Pure — korekta lakieru i powłoka ceramiczna" },
      { src: polerowanieTouring, alt: "Lucid Air Touring po polerowaniu lakieru w WM Detail", caption: "Lucid Air Touring: mycie zewnętrzne i polerowanie lakieru", position: "50% 62%" },
    ],
  },
  {
    slug: "powloki-ceramiczne",
    title: "Powłoki ceramiczne",
    metaTitle: "Powłoka ceramiczna cena | Dąbrowa Górnicza | WM Detail",
    description: "Powłoki ceramiczne w Dąbrowie Górniczej: 1 rok od 800 zł, 3 lata od 1800 zł, 5 lat od 2400 zł. Ochrona i głębia koloru lakieru.",
    h1: "Powłoka ceramiczna w Dąbrowie Górniczej: cena i zakres",
    intro: "Nakładamy powłoki ceramiczne o przewidywanej trwałości roku, 3 lub 5 lat. Auto łatwiej umyć, bo woda i brud słabiej trzymają się lakieru.",
    bullets: ["Przygotowanie i korekta lakieru", "Aplikacja powłoki 2H–10H", "Hydrofobowość i efekt samoczyszczenia", "Ochrona przed UV i ptasimi odchodami", "Gwarancja trwałości"],
    image: serviceCeramic,
    alt: "Aplikacja powłoki ceramicznej na lakier samochodu — WM Detail",
    gallery: [
      { src: serviceCeramic, alt: "Aplikacja powłoki ceramicznej na lakier samochodu w WM Detail", caption: "Powłoka ceramiczna — ochrona lakieru i głębia koloru" },
    ],
  },
  {
    slug: "pranie-tapicerki",
    title: "Pranie tapicerki",
    metaTitle: "Pranie tapicerki samochodowej cena | Dąbrowa Górnicza",
    description: "Pranie tapicerki samochodowej w Dąbrowie Górniczej od 300 zł. Pranie foteli, podsufitki i dywaników, usuwanie plam i zapachów.",
    h1: "Pranie tapicerki samochodowej w Dąbrowie Górniczej",
    intro: "Pierzemy ekstrakcyjnie fotele i kanapę, a w razie potrzeby podsufitkę i dywaniki. Skórę czyścimy, odżywiamy i impregnujemy.",
    bullets: ["Pranie foteli i kanapy", "Pranie podsufitki", "Pranie dywaników i wykładziny", "Usuwanie plam organicznych", "Neutralizacja zapachów"],
    image: praniefotel,
    imagePosition: "50% 70%",
    alt: "Fotel i wykładzina Lucida po praniu tapicerki w WM Detail w Dąbrowie Górniczej",
    gallery: [
      { src: praniefotel, alt: "Fotel i wykładzina Lucida po praniu tapicerki w WM Detail w Dąbrowie Górniczej", caption: "Fotel i wykładzina po praniu tapicerki w Lucidzie", position: "50% 70%" },
      { src: fotelXpeng, alt: "Jasne skórzane fotele XPeng G9 po praniu foteli w WM Detail", caption: "XPeng G9: mycie zewnętrzne i pranie foteli", position: "50% 62%" },
      { src: tapicerkaAudiA3, alt: "Materiałowe fotele Audi A3 8P po praniu foteli w WM Detail", caption: "Audi A3 8P: detailing wewnętrzny i pranie foteli", position: "50% 70%" },
      { src: wnetrzeLucidGt, alt: "Fotel Lucida Air Grand Touring po praniu foteli w WM Detail", caption: "Lucid Air Grand Touring: detailing wewnętrzny i pranie foteli", position: "50% 62%" },
      { src: fotelLucidGt, alt: "Skórzane fotele kolejnego Lucida Air Grand Touring po praniu foteli w WM Detail", caption: "Kolejny Lucid Air Grand Touring: pranie foteli", position: "50% 65%" },
    ],
  },
  {
    slug: "mycie-detailingowe",
    title: "Mycie detailingowe",
    metaTitle: "Mycie detailingowe Dąbrowa Górnicza | WM Detail",
    description: "Ręczne mycie detailingowe samochodu w Dąbrowie Górniczej. Pre wash, dwa wiadra, felgi i opony oraz bezpieczne osuszanie microfibrą.",
    h1: "Mycie detailingowe samochodu — Dąbrowa Górnicza",
    intro: "Pełne, bezpieczne mycie samochodu metodą detailingową: pre wash, dwa wiadra, opony, felgi, wnęki i bezpieczne osuszanie microfibrą.",
    bullets: ["Pre wash i piana aktywna", "Mycie metodą dwóch wiader", "Opony, felgi i wnęki", "Mycie szyb i listew", "Bezpieczne osuszanie"],
    image: servicePolish,
    alt: "Biały Lucid Air GT po detailingu zewnętrznym w studio WM Detail",
    gallery: [
  {
    src: mycieLucidGt,
    alt: "Grafitowy Lucid Grand Touring po myciu zewnętrznym w WM Detail",
    caption: "Grafitowy Lucid Grand Touring — bezpieczne mycie zewnętrzne",
  },
  {
    src: mycieKomora,
    alt: "Czyszczenie komory silnika wykonane przez WM Detail",
    caption: "Komora silnika — bezpieczne czyszczenie i odświeżenie",
  },
  {
    src:audiA3Mycie,
    alt: "Audi A3 po myciu detailingowym w WM Detail w Dąbrowie Górniczej",
    caption: "Audi A3 — mycie detailingowe, felgi, opony i bezpieczne osuszanie",
  },
  {
    src: audiEtronMycie,
    alt: "Audi e-tron Sportback po myciu zewnętrznym w WM Detail",
    caption: "Audi e-tron Sportback — mycie zewnętrzne i pielęgnacja karoserii",
  },
  {
    src: mycieDreamEdition,
    alt: "Lucid Air Dream Edition po myciu zewnętrznym w WM Detail",
    caption: "Lucid Air Dream Edition: mycie zewnętrzne",
    position: "50% 58%",
  },
  {
    src: polerowanieTouring,
    alt: "Lucid Air Touring po myciu zewnętrznym i polerowaniu lakieru w WM Detail",
    caption: "Lucid Air Touring: mycie zewnętrzne i polerowanie lakieru",
    position: "50% 62%",
  },
  {
    src: fotelXpeng,
    alt: "XPeng G9 po myciu zewnętrznym i praniu foteli w WM Detail",
    caption: "XPeng G9: mycie zewnętrzne i pranie foteli",
    position: "50% 62%",
  },
  {
    src: mycieCupra,
    alt: "Cupra Born po myciu zewnętrznym w Dąbrowie Górniczej",
    caption: "Cupra Born: mycie zewnętrzne",
    position: "50% 65%",
  },
],
    
  },
];

export function ServicePageLayout({ slug, children }: { slug: string; children?: ReactNode }) {
  const svc = ALL_SERVICES.find((s) => s.slug === slug)!;
  const others = ALL_SERVICES.filter((s) => s.slug !== slug);
  const content = SERVICE_CONTENT[slug];
  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      <SiteHeader />
      <main className="pt-28 pb-20 px-6">
        <article className="max-w-4xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Strona główna", to: "/" },
              { label: "Usługi", to: "/uslugi/" },
              { label: svc.title },
            ]}
          />
          <p className="eyebrow mb-4">Usługa</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">{svc.h1}</h1>
          <p className="text-lg text-muted-foreground mb-10">{svc.intro}</p>

          <section className="mb-12" aria-label={'Realizacje: ' + svc.title}>
            <div className="grid gap-6 sm:grid-cols-2">
              {svc.gallery.map((photo) => (
                <figure key={photo.alt} className="overflow-hidden rounded-xl border-silver bg-graphite shadow-elegant">
                  <img src={photo.src} alt={photo.alt} width={1280} height={896} loading="lazy" className="h-72 w-full object-cover" style={photo.position ? { objectPosition: photo.position } : undefined} />
                  <figcaption className="p-4 text-sm text-muted-foreground">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <h2 className="font-display text-2xl font-semibold mb-4">Co obejmuje usługa</h2>
          <ul className="space-y-2 text-muted-foreground mb-10 list-disc list-inside">
            {svc.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>

          {content?.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="font-display text-2xl font-semibold mb-4">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-muted-foreground leading-relaxed mb-4">{paragraph}</p>
              ))}
            </section>
          ))}

          <ServicePrices slug={slug} />

          <section className="mb-10 rounded-xl border-silver bg-graphite p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold mb-3">Jak ustalamy zakres i cenę?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Ostateczna wycena zależy od wielkości auta, jego aktualnego stanu oraz oczekiwanego efektu. Możesz zadzwonić, napisać e-mail lub przesłać zdjęcia samochodu — dobierzemy odpowiedni zakres prac i zaproponujemy termin.
            </p>
          </section>

          {children}

          {content && content.faq.length > 0 && (
            <section className="mb-10" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="font-display text-2xl font-semibold mb-4">Najczęściej zadawane pytania</h2>
              <div className="space-y-6">
                {content.faq.map((item) => (
                  <div key={item.q}>
                    <h3 className="font-semibold mb-2">{item.q}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="bg-graphite border-silver rounded-xl p-8 my-10">
            <h2 className="font-display text-2xl font-semibold mb-3">Umów termin</h2>
            <p className="text-muted-foreground mb-6">Zadzwoń lub napisz — dobierzemy zakres usługi do Twojego auta.</p>
            <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-3 px-6 py-3 btn-signal btn-glow rounded-xl font-semibold uppercase tracking-widest text-sm transition-colors">
              <Phone className="w-4 h-4" aria-hidden="true" /> {BUSINESS.phone}
            </a>
          </div>

          <h2 className="font-display text-2xl font-semibold mb-4">Pozostałe usługi</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/uslugi/${o.slug}` as any} className="flex items-center justify-between p-4 rounded-md border-silver hover:bg-secondary transition-colors">
                  <span>{o.title}</span>
                  <ArrowRight className="w-4 h-4 text-silver" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

export function buildServiceHead(slug: string) {
  const svc = ALL_SERVICES.find((s) => s.slug === slug)!;
  const url = `${SITE_URL}/uslugi/${svc.slug}`;
  const img = svc.image.startsWith("http") ? svc.image : `${SITE_URL}${svc.image}`;
  return {
    meta: [
      { title: svc.metaTitle },
      { name: "description", content: svc.description },
      { property: "og:title", content: svc.metaTitle },
      { property: "og:description", content: svc.description },
      { property: "og:url", content: url },
      { property: "og:image", content: img },
      { property: "og:type", content: "website" },
      { property: "og:image:alt", content: svc.alt },
      { name: "twitter:title", content: svc.metaTitle },
      { name: "twitter:description", content: svc.description },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: svc.title,
          serviceType: svc.title,
          // "AutoDetailing" nie istnieje w schema.org; provider odsyła do wpisu firmy ze strony głównej.
          provider: {
            "@type": ["AutoWash", "AutoBodyShop"],
            "@id": `${SITE_URL}/#localbusiness`,
            name: BUSINESS.name,
            telephone: BUSINESS.phone,
            url: SITE_URL,
            address: { "@type": "PostalAddress", streetAddress: BUSINESS.street, postalCode: BUSINESS.postalCode, addressLocality: BUSINESS.city, addressRegion: BUSINESS.region, addressCountry: BUSINESS.country },
          },
          areaServed: AREA_SERVED.map((name) => ({ "@type": "City", name })),
          offers: pricesForService(slug).flatMap(offersFor),
          url,
          image: img,
          description: svc.description,
        }),
      },
      ...(SERVICE_CONTENT[slug]?.faq.length
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: SERVICE_CONTENT[slug].faq.map((item) => ({
                  "@type": "Question",
                  name: item.q,
                  acceptedAnswer: { "@type": "Answer", text: item.a },
                })),
              }),
            },
          ]
        : []),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Strona główna", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Usługi", item: `${SITE_URL}/uslugi` },
            { "@type": "ListItem", position: 3, name: svc.title, item: url },
          ],
        }),
      },
    ],
  };
}

// Helper barrel for routes to import
export const _bind = { createFileRoute };
