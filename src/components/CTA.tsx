import { motion } from "framer-motion"
import { ArrowRight, MessageSquareDot } from "lucide-react"
import { useChat } from "../lib/chat"
import { EASE, Reveal } from "./primitives"

export default function CTA() {
  const { openChat } = useChat()

  return (
    <section className="px-5 pb-20 sm:px-8 lg:pb-28">
      <Reveal>
        <div className="hairline-grid-dark relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] bg-ink px-5 py-16 text-center sm:rounded-[36px] sm:px-10 sm:py-20 lg:px-12 lg:py-28">
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(55,52,240,0.55),transparent_65%)] blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -right-16 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(15,138,95,0.35),transparent_65%)] blur-2xl"
            aria-hidden="true"
          />

          <div className="relative">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-paper/50">
              free for 14 days · no card
            </p>
            <h2 className="mx-auto mt-6 max-w-[18ch] text-balance text-[clamp(2.1rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-paper sm:mt-7">
              Put the boring{" "}
              <em className="font-display font-normal italic text-paper/90">68%</em> on
              autopilot.
            </h2>
            <p className="mx-auto mt-5 max-w-[48ch] text-[15px] leading-relaxed text-paper/60 sm:mt-6 sm:text-[16.5px]">
              Connect your help centre this afternoon. Watch the queue shrink before the
              standup tomorrow.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:mt-11 sm:flex-row sm:gap-3">
              <motion.a
                href="#pricing"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-paper px-8 py-4 text-[14.5px] font-medium text-ink hover:shadow-[0_18px_50px_-18px_rgba(251,250,248,0.45)] sm:w-auto"
              >
                Start building your bot
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
              <motion.button
                onClick={openChat}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-paper/25 px-8 py-4 text-[14.5px] font-medium text-paper transition-colors duration-300 hover:border-paper/60 sm:w-auto"
              >
                <MessageSquareDot className="h-4 w-4" />
                Talk to the bot first
              </motion.button>
            </div>

            <p className="mt-9 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper/35">
              6 hours median time to first resolved conversation
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
