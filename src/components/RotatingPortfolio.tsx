import { useEffect, useRef, useState } from "react";
import { PORTFOLIO } from "@/lib/portfolio";

const SLOTS = 8;
const INTERVAL_MS = 3500;
const FADE_MS = 500;

/**
 * Siatka realizacji na stronie głównej. Co kilka sekund jedno z pól podmienia się
 * na kolejne zdjęcie z całej puli, więc z czasem przewijają się wszystkie realizacje.
 * Start jest zawsze taki sam (pierwsze 8), żeby HTML z serwera zgadzał się z klientem.
 */
export function RotatingPortfolio() {
  const [slots, setSlots] = useState<number[]>(() => Array.from({ length: SLOTS }, (_, i) => i));
  const [fading, setFading] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const pausedRef = useRef(false);
  const stepRef = useRef(0);
  const slotsRef = useRef(slots);
  slotsRef.current = slots;

  useEffect(() => {
    const el = rootRef.current;
    if (!el || PORTFOLIO.length <= SLOTS) return;

    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
    });
    io.observe(el);

    let swapTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = () => {
      if (!visibleRef.current || pausedRef.current || document.hidden) return;

      const current = slotsRef.current;
      const slot = stepRef.current % SLOTS;
      stepRef.current += 1;

      // następne zdjęcie, którego teraz nie widać (pula idzie po kolei, w kółko)
      const shown = new Set(current);
      let next = (Math.max(...current) + 1) % PORTFOLIO.length;
      while (shown.has(next)) next = (next + 1) % PORTFOLIO.length;

      const preload = new Image();
      const apply = () => {
        setFading(slot);
        swapTimer = setTimeout(() => {
          setSlots((prev) => prev.map((v, i) => (i === slot ? next : v)));
          setFading(null);
        }, FADE_MS);
      };
      preload.onload = apply;
      preload.onerror = apply;
      preload.src = PORTFOLIO[next].img;
    };

    const id = setInterval(tick, INTERVAL_MS);
    return () => {
      clearInterval(id);
      if (swapTimer) clearTimeout(swapTimer);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
    >
      {slots.map((idx, slot) => {
        const p = PORTFOLIO[idx];
        return (
          <figure
            key={slot}
            className={`group relative overflow-hidden rounded-lg border-silver transition-opacity ease-in-out motion-reduce:transition-none ${
              fading === slot ? "opacity-0" : "opacity-100"
            }`}
            style={{ transitionDuration: `${FADE_MS}ms` }}
          >
            <img
              src={p.img}
              alt={p.alt}
              loading="lazy"
              width={1280}
              height={896}
              className="w-full h-40 sm:h-52 object-cover transition-transform duration-700 group-hover:scale-105"
              style={"position" in p && p.position ? { objectPosition: p.position } : undefined}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />
            <figcaption className="absolute bottom-0 inset-x-0 p-3 sm:p-4">
              <h3 className="font-display text-sm sm:text-base font-semibold leading-tight text-foreground">{p.title}</h3>
              <p className="text-[11px] uppercase tracking-[0.18em] text-foreground/90 mt-1">{p.tag}</p>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
