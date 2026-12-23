"use client";

import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import Logo from "./Logo";

export default function Header() {
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 24);
      setProgress(max > 0 ? y / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const alias = { skills: "#services" };
    const sections = [...nav.map((n) => n.href), "#skills"].map((h) => document.querySelector(h)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(alias[e.target.id] || `#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      wasOpen.current = true;
      requestAnimationFrame(() => menuRef.current?.querySelector("a")?.focus());
    } else if (wasOpen.current) {
      wasOpen.current = false;
      toggleRef.current?.focus();
    }
    const onKey = (e) => {
      if (!open) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && menuRef.current) {
        const items = [toggleRef.current, ...menuRef.current.querySelectorAll("a")];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "border-b border-line bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div
        className="absolute left-0 top-0 h-[2px] bg-lime transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />
      <div className="shell flex h-[68px] items-center justify-between">
        <a href="#home" className="group flex min-h-11 items-center gap-3" aria-label={`${site.name}, back to top`}>
          <Logo className="h-9 w-9 transition-transform duration-500 group-hover:-rotate-6" />
          <span className="text-[17px] font-extrabold tracking-tight">
            {site.shortName}
            <span className="text-lime">.</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? "true" : undefined}
                  className={`relative inline-flex min-h-11 items-center text-[12px] font-medium uppercase tracking-[0.14em] transition-colors hover:text-lime ${
                    active === item.href ? "text-lime" : "text-paper/80"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-2 left-0 h-px bg-lime transition-all duration-500 ${
                      active === item.href ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`absolute h-px w-4 bg-paper transition-transform ${open ? "rotate-45" : "-translate-y-1"}`} />
          <span className={`absolute h-px w-4 bg-paper transition-transform ${open ? "-rotate-45" : "translate-y-1"}`} />
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 transition-opacity duration-500 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        hidden={!open}
      >
        <ul className="space-y-2">
          {nav.map((item, i) => (
            <li key={item.href} className={open ? "fade-up" : ""} style={{ "--d": `${i * 60}ms` }}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className={`mega block text-[13vw] ${active === item.href ? "text-lime" : "chrome"}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="eyebrow mt-10">{site.role}</p>
      </div>
    </header>
  );
}
