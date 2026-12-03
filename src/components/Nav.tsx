"use client";

import { useEffect, useState } from "react";
import { sectionFromPath, sections } from "@/content/sections";
import { CloseIcon, MenuIcon } from "./Icons";
import styles from "./Nav.module.css";

// The bar lists every section but Contact, which has its own "Say hello" button.
const barLinks = sections.filter((s) => s.id !== "contact");

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Outline the bar once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for the section in the middle of the screen.
  useEffect(() => {
    const observed = ["home", ...sections.map((s) => s.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0% -50% 0%" },
    );
    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Section links are real addresses (/about, /experience …), so they can be shared.
  // On the page they scroll to the section, and the address bar stays at the plain
  // domain. They still work as normal links without JavaScript.
  useEffect(() => {
    const cleanUrl = () => {
      const { pathname, hash, search } = window.location;
      if (hash || sectionFromPath(pathname)) {
        window.history.replaceState(window.history.state, "", "/" + search);
      }
    };
    // Opening /experience (or an old /#experience link) lands on that section; the address
    // then goes back to "/". Wait a tick: Next.js writes the URL once more after hydrating.
    const initial = window.setTimeout(cleanUrl, 0);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin) return;

      // "/" is the top of the page; "/experience" and "#experience" are sections.
      const id = url.pathname === "/" ? decodeURIComponent(url.hash.slice(1)) : sectionFromPath(url.pathname);
      if (id === null) return;
      const target = id && id !== "home" ? document.getElementById(id) : null;
      if (id && id !== "home" && !target) return;
      e.preventDefault();

      if (target) {
        target.scrollIntoView();
        // Move keyboard focus there too, as following a normal in-page link would.
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      } else {
        window.scrollTo({ top: 0 });
      }
      cleanUrl();
    };

    document.addEventListener("click", onClick);
    // A "#…" typed into the address bar: the browser scrolls there, then the URL is cleaned.
    window.addEventListener("hashchange", cleanUrl);
    return () => {
      window.clearTimeout(initial);
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", cleanUrl);
    };
  }, []);

  // The phone menu covers the page: lock scrolling and close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={styles.header} data-scrolled={scrolled || undefined}>
      <div className={`container ${styles.bar}`}>
        <a href="/" className={styles.logo} aria-label="John Anish G, back to top">
          jag.
        </a>
        <nav aria-label="Sections" className={styles.links}>
          {barLinks.map((l) => (
            <a key={l.id} href={`/${l.id}`} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className={styles.actions}>
          <a href="/contact" className={styles.hello}>
            Say hello ✦
          </a>
          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={styles.sheet} hidden={!open}>
        <nav aria-label="Sections" className="container">
          {sections.map((l, i) => (
            <a key={l.id} href={`/${l.id}`} onClick={() => setOpen(false)}>
              <span>0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
