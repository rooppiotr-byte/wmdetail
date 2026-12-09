import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  OPEN_COOKIE_SETTINGS_EVENT,
  disableAnalytics,
  loadAnalytics,
  readConsent,
  saveConsent,
} from "@/lib/consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    if (stored === "granted") loadAnalytics();
    if (stored === null) setVisible(true);

    const reopen = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  if (!visible) return null;

  const accept = () => {
    saveConsent("granted");
    (window as unknown as Record<string, unknown>)["ga-disable-G-VTM05EJ641"] = false;
    loadAnalytics();
    setVisible(false);
  };

  const decline = () => {
    saveConsent("denied");
    disableAnalytics();
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Zgoda na pliki cookies"
      className="fixed inset-x-3 bottom-[5.25rem] md:bottom-4 z-[60] mx-auto max-w-3xl rounded-xl border-silver bg-graphite p-4 shadow-elegant sm:p-6"
    >
      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
        Używamy plików cookies Google Analytics, aby mierzyć ruch na stronie i ją ulepszać. Uruchomimy je
        tylko za Twoją zgodą. Szczegóły znajdziesz w{" "}
        <Link to="/polityka-prywatnosci" className="text-silver underline underline-offset-4 hover:text-foreground">
          polityce prywatności
        </Link>
        .
      </p>
      <div className="mt-3 flex gap-2 sm:mt-4 sm:gap-3 sm:justify-end">
        <button
          type="button"
          onClick={decline}
          className="inline-flex flex-1 sm:flex-none items-center justify-center rounded-xl btn-glow border-silver px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-silver hover:bg-secondary"
        >
          Odrzucam
        </button>
        <button
          type="button"
          onClick={accept}
          className="inline-flex flex-1 sm:flex-none items-center justify-center rounded-xl btn-signal btn-glow px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold uppercase tracking-widest transition-colors"
        >
          Akceptuję
        </button>
      </div>
    </div>
  );
}
