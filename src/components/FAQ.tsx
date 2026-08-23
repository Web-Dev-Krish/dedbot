import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Plus } from "lucide-react"
import { FAQS } from "../lib/content"
import { useChat } from "../lib/chat"
import { EASE, Reveal, SectionHeading } from "./primitives"

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const { openChat } = useChat()

  return (
    <section id="faq" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                The questions <em className="font-display italic">sales</em> always gets asked.
              </>
            }
            body="And the honest answers. If yours is not here, ask the bot — it is the same engine you would be buying."
          />
          <Reveal delay={0.2}>
            <button
              onClick={openChat}
              className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-line-2 px-6 py-3.5 text-[14px] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-ink sm:mt-8"
            >
              Ask the bot instead
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            </button>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-line border-y border-line">
            {FAQS.map((item, i) => {
              const open = openIndex === i
              return (
                <Reveal key={item.q} delay={i * 0.05}>
                  <div>
                    <button
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="group flex w-full items-start justify-between gap-5 py-5 text-left sm:gap-6 sm:py-6"
                    >
                      <span
                        className={
                          "text-[15.5px] font-medium leading-snug tracking-[-0.015em] transition-colors duration-300 sm:text-[16.5px] " +
                          (open ? "text-ink" : "text-ink-2 group-hover:text-ink")
                        }
                      >
                        {item.q}
                      </span>
                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className={
                          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 " +
                          (open
                            ? "border-ink bg-ink text-paper"
                            : "border-line-2 text-ink")
                        }
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.42, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[62ch] pb-6 pr-4 text-[14.5px] leading-relaxed text-ink-soft sm:pb-7 sm:pr-10 sm:text-[15px]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
