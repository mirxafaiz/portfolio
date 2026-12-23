import { journey } from "@/data/site";
import MaskText from "./MaskText";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";

export default function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative pt-28 md:pt-44">
      <div className="shell">
        <p className="eyebrow mb-5">Learning / building / shipping</p>
        <h2 id="journey-title" className="mb-14 md:mb-20">
          <MaskText lines={["The journey."]} className="mega block text-[15vw] md:text-[clamp(80px,9vw,140px)]" lineClassName="chrome" />
        </h2>

        <ol className="border-t border-line">
          {journey.map((j, i) => (
            <Reveal
              as="li"
              key={j.title}
              delay={i * 70}
              className="group grid gap-4 border-b border-line py-10 md:grid-cols-[minmax(160px,300px)_1fr_auto] md:gap-8 md:py-12"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-xl text-paper md:text-2xl">{j.when}</span>
                <span className="text-xs text-paper/55">/ 0{i + 1}</span>
              </div>
              <div>
                <h3 className="text-[clamp(20px,2.2vw,28px)] font-semibold leading-tight tracking-[-0.02em] transition-colors group-hover:text-lime">
                  {j.title}
                </h3>
                <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-paper/60">{j.text}</p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2" aria-label="Skills involved">
                  {j.tags.map((t) => (
                    <li key={t} className="text-xs text-paper/65">
                      <span className="text-lime">+</span> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <ArrowUpRight className="hidden h-5 w-5 text-lime transition-transform duration-500 group-hover:rotate-45 md:block" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
