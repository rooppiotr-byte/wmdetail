import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";

import logoAsset from "@/assets/wm-detail-logo-white.webp";
import { BUSINESS } from "@/lib/site";

type NavItem = { label: string; hash?: string; to?: string };

const navigation: NavItem[] = [
  { label: "Usługi", hash: "uslugi" },
  { label: "Realizacje", hash: "realizacje" },
  { label: "Cennik", hash: "cennik" },
  { label: "O nas", to: "/o-nas" },
  { label: "Kontakt", hash: "kontakt" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" aria-label="WM Detail Car Detailing — strona główna" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
          <img src={logoAsset} alt="WM Detail Car Detailing — logo" className="h-10 w-auto sm:h-[3.4rem]" width={800} height={209} />
        </Link>

        <nav aria-label="Główna" className="hidden items-center gap-6 xl:gap-8 text-sm font-medium uppercase tracking-widest text-muted-foreground lg:flex">
          {navigation.map((item) => (
            <Link key={item.label} to={(item.to ?? "/") as any} hash={item.hash} className="transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={BUSINESS.phoneHref} aria-label={'Zadzwoń ' + BUSINESS.phone} className="hidden items-center gap-2 rounded-xl btn-signal btn-glow px-4 py-2 text-xs font-semibold uppercase tracking-widest sm:inline-flex sm:px-5 sm:py-2.5 sm:text-sm">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{BUSINESS.phone}</span>
          </a>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-md border-silver text-foreground lg:hidden" aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)}>
            {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav aria-label="Menu mobilne" className="border-t border-border bg-background px-6 py-5 lg:hidden">
          <ul className="mx-auto max-w-7xl space-y-1">
            {navigation.map((item) => (
              <li key={item.label}>
                <Link to={(item.to ?? "/") as any} hash={item.hash} onClick={() => setIsMenuOpen(false)} className="block rounded-md px-4 py-3 text-sm font-semibold uppercase tracking-widest text-foreground transition-colors hover:bg-secondary">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="hidden pt-3 md:block">
              <a href={BUSINESS.phoneHref} className="inline-flex w-full items-center justify-center gap-2 rounded-xl btn-signal btn-glow px-5 py-3 text-sm font-semibold uppercase tracking-widest">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Zadzwoń: {BUSINESS.phone}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
