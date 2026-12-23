"use client";

import { useEffect, useState } from "react";

export default function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact");
      const nearContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setShow(window.scrollY > window.innerHeight * 0.6 && !nearContact);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#contact"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`glow-lime fixed bottom-5 right-5 z-40 hidden items-center md:flex gap-3 rounded-full bg-ink/90 p-2 text-sm md:pr-5 font-semibold backdrop-blur transition-all duration-500 md:bottom-7 md:right-7 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-lime text-ink">
        <span className="pulse-dot absolute inset-0 rounded-full" />
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </span>
      <span className="sr-only md:not-sr-only">Let&apos;s talk</span>
    </a>
  );
}
