import Image from "next/image";
import { site } from "@/data/site";
import Reveal from "./Reveal";
import MaskText from "./MaskText";
import Marquee from "./Marquee";
import { ArrowUpRight } from "./Icons";

export default function Intro() {
  return (
    <section id="about" aria-labelledby="intro-title" className="relative pt-28 md:pt-40">
      <div className="shell grid items-end gap-12 md:grid-cols-[1fr_1.05fr] md:gap-16">
        <Reveal className="relative order-2 md:order-1">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[28px] border border-line bg-ink-3">
            <Image
              src={site.campus}
              alt="Mirza Faiz standing in front of the University of Central Punjab building in Lahore"
              fill
              sizes="(max-width: 768px) 90vw, 460px"
              className="object-cover saturate-[0.85] transition-transform duration-[1.2s] ease-out hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
            <p className="eyebrow absolute bottom-5 left-5 text-paper/90">
              Mirza Faiz <span className="text-lime">/</span> UCP, Lahore
            </p>
          </div>
        </Reveal>

        <div className="order-1 md:order-2">
          <h2 id="intro-title" className="mb-8 md:mb-10">
            <MaskText lines={["Intro"]} className="block text-[22vw] font-black leading-[0.86] tracking-[-0.07em] md:text-[150px]" lineClassName="chrome" />
          </h2>
          <Reveal delay={120} className="rounded-[24px] border border-line bg-ink-2/80 p-7 text-[17px] leading-[1.75] text-paper/65 md:p-10">
            <p>
              Hey, I&apos;m <strong className="font-semibold text-paper">Mirza Faiz.</strong> A developer who enjoys turning
              ideas into fast, modern websites, useful software and automations that quietly take work off people&apos;s plates.
            </p>
            <p className="mt-4">
              I build across the stack, from <strong className="font-semibold text-paper">React</strong> and{" "}
              <strong className="font-semibold text-paper">Next.js</strong> interfaces to{" "}
              <strong className="font-semibold text-paper">Supabase</strong> backends, and I write{" "}
              <strong className="font-semibold text-paper">Python</strong> to automate the boring parts. My latest build is{" "}
              <strong className="font-semibold text-paper">NEXORA</strong>, a full-stack electronics store.
            </p>
            <p className="mt-4">
              <strong className="font-semibold text-paper">Education:</strong> BS Computer Science, 5th semester, at the{" "}
              {site.university}, Lahore.
            </p>
            <p className="mt-4">
              <strong className="font-semibold text-paper">Focus:</strong> full-stack web development, software engineering and
              AI-powered workflow automation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                See my work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-lime hover:text-lime"
              >
                Let&apos;s talk
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
