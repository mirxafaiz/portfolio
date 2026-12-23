"use client";

import { useEffect, useRef, useState } from "react";
import { processSteps, processTags, site } from "@/data/site";
import { ArrowUpRight } from "./Icons";

export default function Process() {
  const ref = useRef(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const v = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setP(v);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const step = Math.min(processSteps.length - 1, Math.floor(p * processSteps.length * 0.999));

  return (
    <section
      ref={ref}
      aria-labelledby="process-title"
      className="relative h-[300vh] motion-reduce:h-auto"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:py-24">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[150vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(198,255,0,0.08)_40deg,transparent_90deg)] motion-reduce:hidden"
          style={{ transform: `translate(-50%, -50%) rotate(${p * 300}deg)` }}
          aria-hidden="true"
        />

        <div className="shell relative flex items-start justify-between pt-24 md:pt-28">
          <h2 id="process-title" className="sr-only">
            From idea to something real: imagine, build, automate.
          </h2>
          <p className="eyebrow">Ideas into experiences</p>
          <p className="eyebrow text-right">Designed &amp; built by {site.name}</p>
        </div>

        <div className="shell relative flex flex-1 flex-col items-center justify-center">
          <ul className="mb-10 flex flex-wrap justify-center gap-3 md:mb-14" aria-label="What I make">
            {processTags.map((t, i) => (
              <li
                key={t.title}
                className={`rounded-2xl border px-4 py-3 text-center transition-all duration-700 ${
                  i === step ? "border-lime/60 bg-lime/[0.07]" : "border-line bg-ink-2/60"
                }`}
              >
                <span className="block text-sm font-black tracking-tight">{t.title}</span>
                <span className="eyebrow block text-[12px]">{t.sub}</span>
              </li>
            ))}
          </ul>

          <div className="relative grid w-full min-w-0 grid-cols-[minmax(0,1fr)] place-items-center motion-reduce:gap-12">
            {processSteps.map((s, i) => {
              const offset = i - step;
              return (
                <div
                  key={s.word}
                  aria-hidden={i !== step}
                  className="col-start-1 row-start-1 w-full text-center transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:!col-auto motion-reduce:!row-auto motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:!blur-none"
                  style={{
                    transform: `translateY(${offset * 60}%) scale(${offset === 0 ? 1 : 0.9})`,
                    opacity: offset === 0 ? 1 : 0,
                    filter: offset === 0 ? "none" : "blur(8px)",
                  }}
                >
                  <p className="eyebrow mb-4">
                    <span className="text-lime">{s.index}</span> / {s.kicker}
                  </p>
                  <p className="mega chrome text-[16vw] md:text-[13vw]">{s.word}</p>
                  <p className="mx-auto mt-5 max-w-md px-2 text-base text-paper/65 md:text-lg">{s.line}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="shell relative flex items-center justify-between gap-6 pb-10 md:pr-48">
          <div className="flex flex-1 items-center gap-4">
            <span className="eyebrow hidden sm:inline">Scroll to see it take shape</span>
            <div className="h-px max-w-[220px] flex-1 bg-line">
              <div className="h-px bg-lime" style={{ width: `${p * 100}%` }} />
            </div>
            <span className="eyebrow tabular-nums text-paper">
              0{step + 1} / 0{processSteps.length}
            </span>
          </div>
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-3 text-sm font-medium transition-colors hover:border-lime hover:text-lime"
          >
            Explore the work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
        </div>
      </div>
    </section>
  );
}
