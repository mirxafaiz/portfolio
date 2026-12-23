"use client";

import { useId, useState } from "react";
import { services } from "@/data/site";
import MaskText from "./MaskText";
import Reveal from "./Reveal";
import { ArrowDownRight, ArrowUpRight } from "./Icons";

export default function Services() {
  const [open, setOpen] = useState(-1);
  const base = useId();

  return (
    <section id="services" aria-labelledby="services-title" className="relative pt-24 md:pt-36">
      <div className="shell mb-14 flex flex-col-reverse gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
        <p className="eyebrow">The toolkit / what I build</p>
        <h2 id="services-title" className="text-left md:text-right">
          <MaskText
            lines={["What I", "can do"]}
            className="mega block text-[17vw] md:text-[clamp(90px,10vw,150px)]"
            lineClassName="chrome-split block"
          />
        </h2>
      </div>

      <div className="border-t border-line">
        {services.map((s, i) => {
          const isOpen = open === i;
          const panelId = `${base}-panel-${i}`;
          const btnId = `${base}-btn-${i}`;
          return (
            <Reveal key={s.title} delay={i * 60} className={`border-b border-line transition-colors duration-500 ${isOpen ? "bg-lime text-ink" : "hover:bg-ink-2"}`}>
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="shell grid w-full grid-cols-[48px_1fr_auto] items-center gap-4 py-7 text-left md:grid-cols-[112px_1fr_auto] md:py-8"
                >
                  <span className={`text-base tabular-nums md:text-lg ${isOpen ? "text-ink" : "text-paper/80"}`}>
                    0{i + 1}
                  </span>
                  <span className="text-[clamp(20px,2.6vw,28px)] font-extrabold uppercase tracking-[-0.03em]">{s.title}</span>
                  <span className={`transition-transform duration-500 ${isOpen ? "text-ink" : "text-lime"}`}>
                    {isOpen ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownRight className="h-5 w-5" />}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className="shell grid gap-6 pb-9 md:grid-cols-[112px_1fr_1fr] md:gap-4">
                    <span className="hidden md:block" />
                    <p className="max-w-md text-[15px] leading-relaxed text-ink/80">{s.text}</p>
                    <ul className="flex flex-wrap content-start gap-2" aria-label="Tools">
                      {s.tags.map((t) => (
                        <li key={t} className="rounded-md border border-ink/40 px-3 py-1.5 text-xs font-semibold">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
