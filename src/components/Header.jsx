import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { btnPrimary, focusRing } from "../lib/ui";

// Edit your name here (the surname hides on smaller screens)
const BRAND = { first: "Ashwin", last: "Maharjan" };

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "CV", href: "#cv" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mark, setMark] = useState({ left: 0, width: 0, ready: false });

  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const listRef = useRef(null);
  const itemRefs = useRef({});

  /* ---------- Scroll: active section, progress, border state ---------- */
  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const top = window.scrollY;
      const headerH = headerRef.current?.offsetHeight ?? 0;

      const line = top + headerH + 120;
      let current = links[0].label;
      links.forEach(({ label, href }) => {
        const sec = document.querySelector(href);
        if (sec && sec.getBoundingClientRect().top + top <= line) current = label;
      });
      if (window.innerHeight + top >= document.documentElement.scrollHeight - 4) {
        current = links[links.length - 1].label;
      }
      setActive(current);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(top / max, 1) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;

      setScrolled(top > 16);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ---------- Underline that slides to the active desktop link ---------- */
  const measureMark = useCallback(() => {
    const el = itemRefs.current[active];
    const list = listRef.current;
    if (!el || !list) return;
    const l = list.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    // underline spans the text, not the padding
    setMark({ left: r.left - l.left + 14, width: r.width - 28, ready: true });
  }, [active]);

  useLayoutEffect(() => {
    measureMark();
    window.addEventListener("resize", measureMark);
    // re-measure once webfonts finish loading (link widths change)
    document.fonts?.ready.then(measureMark);
    return () => window.removeEventListener("resize", measureMark);
  }, [measureMark]);

  /* ---------- Mobile menu: lock page scroll, Esc / outside click / resize ---------- */
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onPointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false);
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  /* ---------- Smooth scroll to a section, below the header ---------- */
  const goTo = (e, label, href) => {
    e.preventDefault();
    setOpen(false);
    const section = document.querySelector(href);
    if (section) {
      const headerH = headerRef.current?.offsetHeight ?? 0;
      const y = section.getBoundingClientRect().top + window.scrollY;
      // wait a frame so the scroll lock is released before scrolling
      requestAnimationFrame(() => {
        window.scrollTo({ top: Math.max(y - headerH + 1, 0), behavior: "smooth" });
      });
      history.pushState(null, "", href);
    }
    setActive(label);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 w-full border-b bg-bg transition-colors duration-300 ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-6 md:h-[72px] md:px-10 xl:px-[100px]">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => goTo(e, "Home", "#home")}
          aria-label={`${BRAND.first} ${BRAND.last}, back to top`}
          className={`rounded-md text-lg font-semibold tracking-tight text-heading transition-colors duration-200 hover:text-primary ${focusRing}`}
        >
          {BRAND.first}
          <span className="hidden font-normal text-body xl:inline"> {BRAND.last}</span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul ref={listRef} className="relative flex items-center">
            {links.map(({ label, href }) => (
              <li key={label} ref={(el) => (itemRefs.current[label] = el)}>
                <a
                  href={href}
                  onClick={(e) => goTo(e, label, href)}
                  aria-current={active === label ? "true" : undefined}
                  className={`block rounded-md px-3.5 py-2 text-[0.92rem] font-medium transition-colors duration-200 ${focusRing} ${
                    active === label ? "text-heading" : "text-body hover:text-heading"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-1 h-0.5 bg-primary transition-[left,width,opacity] duration-300 ease-out motion-reduce:transition-none ${
                mark.ready ? "opacity-100" : "opacity-0"
              }`}
              style={{ left: mark.left, width: mark.width }}
            />
          </ul>
        </nav>

        {/* Right side: availability + CTA */}
        <div className="hidden items-center gap-5 md:flex">
          <span className="hidden items-center gap-2 font-mono text-xs text-body xl:inline-flex">
            <span className="h-2 w-2 rounded-full bg-success" />
            Open to work
          </span>
          <a
            href="#contact"
            onClick={(e) => goTo(e, "Contact", "#contact")}
            className={`inline-flex items-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-bg transition-colors duration-200 hover:bg-primary-hover ${focusRing}`}
          >
            Let&apos;s talk
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-line bg-surface transition-colors hover:border-muted md:hidden ${focusRing}`}
        >
          <span
            className={`h-0.5 w-4.5 rounded bg-heading transition-transform duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-4.5 rounded bg-heading transition-opacity duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-4.5 rounded bg-heading transition-transform duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Scroll progress: a plain accent line on the header's bottom edge */}
      <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5">
        <div ref={progressRef} className="h-full origin-left scale-x-0 bg-primary" />
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-nav"
        aria-hidden={!open}
        inert={!open}
        className={`absolute inset-x-0 top-full border-b border-line bg-bg px-6 pb-8 pt-2 transition-[opacity,visibility] duration-200 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {links.map(({ label, href }) => (
              <li key={label} className="border-b border-line">
                <a
                  href={href}
                  onClick={(e) => goTo(e, label, href)}
                  aria-current={active === label ? "true" : undefined}
                  className={`flex items-center justify-between py-4 text-xl font-medium tracking-tight transition-colors ${
                    active === label ? "text-primary" : "text-heading hover:text-primary"
                  }`}
                >
                  {label}
                  {active === label && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-body">
              <span className="h-2 w-2 rounded-full bg-success" />
              Open to work
            </span>
            <a href="#contact" onClick={(e) => goTo(e, "Contact", "#contact")} className={btnPrimary}>
              Let&apos;s talk
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
