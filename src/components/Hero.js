"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowDownLeft, ArrowUpRight } from "./Icons";

const WORD = "PORTFOLIO".split("");
const RINGS = [34, 48, 62, 78, 96];

export default function Hero() {
  const lettersRef = useRef(null);
  const ringsRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      const p = y / window.innerHeight;
      if (lettersRef.current) {
        lettersRef.current.style.transform = `translate3d(0, ${y * 0.38}px, 0) scale(${1 - p * 0.08})`;
        lettersRef.current.style.opacity = `${1 - p * 0.9}`;
      }
      if (ringsRef.current) {
        ringsRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0) rotate(${p * 25}deg)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="home"
      aria-label="Mirza Faiz, website, software and automation developer"
      className="grain relative isolate min-h-[100svh] overflow-hidden bg-[radial-gradient(ellipse_at_50%_55%,#1a1a1c_0%,#0a0a0a_62%)]"
    >
      <div ref={ringsRef} className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-[58%] aspect-square w-[max(130vh,120vw)] -translate-x-1/2 -translate-y-1/2 md:w-[max(118vh,92vw)]">
          {RINGS.map((size, i) => (
            <span key={size} className="orb-ring" style={{ width: `${size}%`, height: `${size}%`, "--i": i }} />
          ))}
          <div className="orbit absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2">
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_18px_4px_rgba(198,255,0,0.45)]" />
          </div>
          <div className="orbit absolute left-1/2 top-1/2 h-[96%] w-[96%] -translate-x-1/2 -translate-y-1/2 [animation-direction:reverse] [animation-duration:48s]">
            <span className="absolute left-1/2 bottom-0 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-paper/50" />
          </div>
        </div>
      </div>

      <div
        ref={lettersRef}
        className="absolute inset-x-0 top-[38%] z-10 flex justify-center will-change-transform md:top-[34%]"
        aria-hidden="true"
      >
        <p className="mega flex select-none whitespace-nowrap text-[17.4vw] leading-[0.82] md:text-[15.6vw]">
          {WORD.map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.04em]">
              <span className="hero-letter chrome" style={{ "--i": i }}>
                {ch}
              </span>
            </span>
          ))}
        </p>
      </div>

      <h1 className="sr-only">Mirza Faiz, website developer, software developer and automation developer</h1>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-ink via-ink/70 to-transparent md:h-28" />

      <div className="shell absolute inset-x-0 bottom-[86px] z-30 flex flex-col gap-6 md:bottom-[18%] md:flex-row md:items-end md:justify-between">
        <div className="fade-up max-w-md" style={{ "--d": "900ms" }}>
          <p className="eyebrow mb-3 text-paper">Mirza Faiz</p>
          <p className="text-[28px] font-bold leading-[1.05] tracking-tight md:text-[38px]">
            Website <span className="font-medium text-paper/60">Developer</span>
          </p>
          <p className="mt-2 text-sm text-paper/70">&amp; Software · Automation Developer</p>
        </div>

        <div className="fade-up hidden items-center gap-3 md:flex" style={{ "--d": "1050ms" }}>
          <a
            href="#projects"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 transition-colors hover:border-lime hover:text-lime"
            aria-label="Jump to selected work"
          >
            <ArrowDownLeft />
          </a>
          <a
            href="#contact"
            className="flex min-h-11 items-center rounded-full border border-paper/25 px-6 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors hover:border-lime hover:bg-lime hover:text-ink"
          >
            Contact
          </a>
        </div>
      </div>

      <div className="shell absolute inset-x-0 bottom-3 z-30 flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.18em] text-paper/60">
        <p className="flex items-center gap-2 whitespace-nowrap">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
          Available for collaborations
        </p>
        <a href="#about" className="hidden min-h-11 items-center gap-2 transition-colors hover:text-lime sm:flex">
          Scroll to explore
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
        <a href="#projects" className="hidden min-h-11 items-center gap-2 whitespace-nowrap transition-colors hover:text-lime sm:flex">
          Selected work
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
