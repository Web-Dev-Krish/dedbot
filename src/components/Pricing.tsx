import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Check, Sparkles } from "lucide-react"
import { PLANS } from "../lib/content"
import { useChat } from "../lib/chat"
import { EASE, Reveal, SectionHeading, Serif } from "./primitives"

export default function Pricing() {
  const [yearly, setYearly] = useState(true)
  const { openChat } = useChat()

  return (
    <section id="pricing" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
      <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Cheaper than the <Serif>first hour</Serif> of a support shift.
            </>
          }
          body="Per-bot pricing, no per-seat tax, no conversation overage surprises. Cancel whenever."
        />

        <Reveal delay={0.15}>
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <span
              className={`text-[13px] transition-colors ${!yearly ? "text-ink" : "text-ink-soft"}`}
            >
              Monthly
            </span>
            <button
              onClick={() => setYearly((v) => !v)}
              aria-label="Toggle billing period"
              className="relative h-8 w-[62px] rounded-full border border-line-2 bg-paper-2 p-1 transition-colors hover:border-ink"
            >
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 520, damping: 34 }}
                className={`block h-[22px] w-[22px] rounded-full bg-ink ${yearly ? "ml-auto" : ""}`}
              />
            </button>
            <span
              className={`text-[13px] transition-colors ${yearly ? "text-ink" : "text-ink-soft"}`}
            >
              Yearly
              <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                −20%
              </span>
            </span>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 lg:grid-cols-3">
        {PLANS.map((plan, i) => {
          const price = yearly ? plan.yearly : plan.monthly
          return (
            <Reveal key={plan.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: EASE }}
                className={
                  "relative flex h-full flex-col rounded-[28px] p-6 sm:p-9 " +
                  (plan.featured
                    ? "hairline-grid-dark bg-ink text-paper shadow-[0_50px_110px_-50px_rgba(16,16,16,0.8)]"
                    : "border border-line bg-paper transition-shadow duration-500 hover:shadow-[0_30px_80px_-40px_rgba(16,16,16,0.35)]")
                }
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper sm:left-8">
                    <Sparkles className="h-3 w-3" /> most picked
                  </span>
                )}

                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[17px] font-medium tracking-[-0.02em]">{plan.name}</h3>
                  <span
                    className={
                      "font-mono text-[10px] uppercase tracking-[0.16em] " +
                      (plan.featured ? "text-paper/45" : "text-ink-soft")
                    }
                  >
                    {plan.conversations}
                  </span>
                </div>

                <p
                  className={
                    "mt-3 min-h-[42px] max-w-[30ch] text-[13.5px] leading-relaxed sm:text-[14px] " +
                    (plan.featured ? "text-paper/55" : "text-ink-soft")
                  }
                >
                  {plan.blurb}
                </p>

                <div className="mt-6 flex items-end gap-2 sm:mt-7">
                  <span className="relative overflow-hidden text-[clamp(2.5rem,4vw,3.2rem)] font-medium leading-none tracking-[-0.045em]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={price}
                        initial={{ y: 22, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -22, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="block"
                      >
                        ${price}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span
                    className={
                      "pb-1.5 text-[12.5px] sm:text-[13px] " +
                      (plan.featured ? "text-paper/50" : "text-ink-soft")
                    }
                  >
                    /month
                  </span>
                </div>

                <div
                  className={
                    "my-7 h-px w-full " + (plan.featured ? "bg-paper/15" : "bg-line")
                  }
                />

                <ul className="flex flex-1 flex-col gap-3.5">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-[13.5px] leading-snug sm:text-[14px]"
                    >
                      <Check
                        className={
                          "mt-0.5 h-4 w-4 shrink-0 " +
                          (plan.featured ? "text-paper/70" : "text-accent")
                        }
                      />
                      <span className={plan.featured ? "text-paper/80" : "text-ink-2"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={plan.name === "Scale" ? openChat : undefined}
                  className={
                    "group mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-medium transition-all duration-300 hover:-translate-y-0.5 " +
                    (plan.featured
                      ? "bg-paper text-ink hover:shadow-[0_18px_50px_-18px_rgba(251,250,248,0.5)]"
                      : "border border-line-2 text-ink hover:border-ink hover:bg-ink hover:text-paper")
                  }
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.1}>
        <p className="mt-8 text-center font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-soft sm:text-[11px]">
          Enterprise? Custom volume, private deployment, security review — talk to us.
        </p>
      </Reveal>
    </section>
  )
}
