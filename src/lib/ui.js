import { useEffect } from "react";

/* Shared class strings so every button, card and chip looks the same. */

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const btnBase = `inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${focusRing}`;

export const btnPrimary = `${btnBase} bg-primary px-5 py-3 text-bg hover:bg-primary-hover`;

export const btnSecondary = `${btnBase} border border-line px-5 py-3 text-heading hover:border-muted hover:bg-surface-2`;

export const card = "rounded-xl border border-line bg-surface";

export const chip =
  "rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-body";

export const iconTile =
  "grid shrink-0 place-items-center rounded-lg border border-line bg-surface-2 text-primary";

export const sectionPad = "px-6 py-20 md:px-10 md:py-24 xl:px-[100px]";

/* Smooth scroll that lands just below the fixed header. */
export function scrollToSection(e, href) {
  e.preventDefault();
  const section = document.querySelector(href);
  if (!section) return;
  const headerH = document.querySelector("header")?.offsetHeight ?? 0;
  const y = section.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: Math.max(y - headerH + 1, 0), behavior: "smooth" });
  history.pushState(null, "", href);
}

/*
  One short, quiet fade-up per element, in the order given.
  Uses IntersectionObserver, so it keeps working when content above
  changes height (e.g. the project filter). Skipped entirely when the
  visitor prefers reduced motion.
*/
export function useReveal(refs) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const els = refs.map((r) => r.current).filter(Boolean);

    els.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = `opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) ${
        100 + i * 120
      }ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) ${100 + i * 120}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.style.opacity = "";
          target.style.transform = "";
          io.unobserve(target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      els.forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.transition = "";
      });
    };
    // refs are stable objects; run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
