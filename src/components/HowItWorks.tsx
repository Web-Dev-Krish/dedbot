import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { STEPS } from "../lib/content"
import { EASE, Reveal, SectionHeading, Serif } from "./primitives"

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.4"] })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section id="how" className="relative border-y border-line bg-paper-2/40">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Live before lunch. <Serif>Trusted</Serif> by the end of the week.
            </>
          }
          body="No prompt engineering degree required. Three steps, one afternoon, and a dashboard that tells you exactly what to fix next."
        />

        <div ref={ref} className="relative mt-16 sm:mt-20">
          {/* rail — only visible on lg+ where items are in a row */}
          <div className="absolute left-[7px] top-2 hidden h-full w-px bg-line lg:block" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[7px] top-2 hidden w-px bg-ink lg:block"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-10">
            {STEPS.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.12}>
                <div className="relative">
                  <span className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border border-ink bg-paper">
                    <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                  </span>

                  <div className="mt-7 lg:mt-9">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                        {step.index}
                      </span>
                      <span className="h-px w-8 translate-y-[-4px] bg-line-2" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft sm:text-[10.5px]">
                        {step.meta}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[clamp(1.4rem,2.6vw,2rem)] font-medium tracking-[-0.03em]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[38ch] text-[14.5px] leading-relaxed text-ink-soft sm:text-[15px]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 flex flex-col items-stretch gap-4 rounded-3xl border border-line bg-paper p-6 sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <p className="max-w-[46ch] text-[14.5px] leading-relaxed text-ink-2 sm:text-[16px]">
              <span className="font-medium">Migration is on us.</span> Bring your existing
              macros, intents and help articles — we map them, deduplicate, and show you a
              before/after preview before anything goes live.
            </p>
            <a
              href="#pricing"
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[14px] font-medium text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_44px_-16px_rgba(16,16,16,0.6)]"
            >
              See plans
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
