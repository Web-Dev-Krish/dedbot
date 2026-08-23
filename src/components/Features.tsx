import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  BarChart3,
  Check,
  FileText,
  Globe2,
  Layers,
  RefreshCw,
  UserCheck,
  type LucideIcon,
} from "lucide-react"
import { CAPABILITIES } from "../lib/content"
import { EASE, Reveal, SectionHeading, Serif } from "./primitives"

const CAP_ICONS: Record<string, LucideIcon> = {
  Knowledge: Layers,
  Handoff: UserCheck,
  Global: Globe2,
  Analytics: BarChart3,
}

interface Source {
  name: string
  docs: number
  icon: LucideIcon
}

const SOURCES: Source[] = [
  { name: "help.fieldnotes.io", docs: 412, icon: FileText },
  { name: "Notion · Internal wiki", docs: 1_204, icon: Layers },
  { name: "Zendesk · 2 yrs of tickets", docs: 8_930, icon: RefreshCw },
  { name: "Sitemap · 86 pages", docs: 86, icon: Globe2 },
]

function SourceSync() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % (SOURCES.length + 2)), 1250)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-paper">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
          knowledge sources
        </span>
        <span className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
          <span className="h-1.5 w-1.5 rounded-full bg-mint" /> live sync
        </span>
      </div>

      <div className="divide-y divide-line">
        {SOURCES.map((source, i) => {
          const phase = i < step ? "synced" : i === step ? "indexing" : "queued"
          const Icon = source.icon
          return (
            <div
              key={source.name}
              className="flex items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-500 " +
                    (phase === "queued"
                      ? "border-line bg-paper-2 text-ink-soft/50"
                      : phase === "indexing"
                        ? "border-accent/40 bg-accent-soft text-accent"
                        : "border-line bg-paper-3 text-ink")
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium sm:text-[13.5px]">{source.name}</p>
                  <p className="font-mono text-[10px] text-ink-soft sm:text-[10.5px]">
                    {source.docs.toLocaleString()} passages
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="h-1 w-12 overflow-hidden rounded-full bg-paper-3 sm:w-24">
                  <motion.div
                    className="h-full rounded-full bg-ink"
                    animate={{
                      width: phase === "queued" ? "0%" : phase === "indexing" ? "62%" : "100%",
                    }}
                    transition={{ duration: phase === "synced" ? 0.6 : 1.1, ease: EASE }}
                  />
                </div>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={phase}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className={
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full " +
                      (phase === "synced" ? "bg-mint/10 text-mint" : "bg-paper-3 text-ink-soft")
                    }
                  >
                    {phase === "synced" ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                        className="block h-2.5 w-2.5 rounded-full border border-current border-t-transparent"
                      />
                    )}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function MiniBars() {
  const bars = [38, 52, 44, 66, 58, 79, 88]
  return (
    <div className="mt-7 flex h-20 items-end gap-2">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: i * 0.07, ease: EASE }}
          className={`flex-1 rounded-t-md ${i === bars.length - 1 ? "bg-accent" : "bg-ink/15"}`}
        />
      ))}
    </div>
  )
}

export default function Features() {
  const [first, ...rest] = CAPABILITIES

  return (
    <section
      id="product"
      className="relative mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-32"
    >
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="What it does"
          title={
            <>
              A colleague who read <Serif>every</Serif> document
              <br className="hidden sm:block" /> and never forgets a detail.
            </>
          }
        />
        <Reveal delay={0.2} className="max-w-xs text-base lg:text-right">
          <p className="text-[14px] leading-relaxed text-ink-soft lg:text-[14px]">
            Four things matter in a support bot: what it knows, when it stops, how many
            languages, and whether you can prove it worked. dedbot does all four.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 lg:grid-cols-3">
        {/* big card */}
        <Reveal className="lg:col-span-2">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="h-full rounded-[28px] border border-line bg-paper-2/40 p-6 transition-shadow duration-500 hover:shadow-[0_30px_80px_-40px_rgba(16,16,16,0.35)] sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                {first.tag}
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-soft">
                step 01
              </span>
            </div>
            <h3 className="mt-6 max-w-[22ch] text-[clamp(1.5rem,3vw,2.3rem)] font-medium leading-[1.08] tracking-[-0.03em] sm:mt-7">
              {first.title}
            </h3>
            <p className="mt-4 max-w-[52ch] text-[14.5px] leading-relaxed text-ink-soft sm:text-[15px]">
              {first.body}
            </p>
            <SourceSync />
          </motion.div>
        </Reveal>

        {/* remaining cards */}
        {rest.map((cap, i) => {
          const Icon = CAP_ICONS[cap.tag] ?? Layers
          return (
            <Reveal key={cap.title} delay={0.08 * (i + 1)} className="lg:col-span-1">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="group flex h-full flex-col justify-between rounded-[28px] border border-line bg-paper p-6 transition-all duration-500 hover:border-ink/25 hover:shadow-[0_30px_80px_-40px_rgba(16,16,16,0.35)] sm:p-9"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-paper-2 text-ink transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-soft">
                      0{i + 2}
                    </span>
                  </div>
                  <h3 className="mt-7 text-[20px] font-medium leading-tight tracking-[-0.025em] sm:mt-8 sm:text-[22px]">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-soft sm:text-[14.5px]">
                    {cap.body}
                  </p>
                </div>
                {cap.tag === "Analytics" && <MiniBars />}
              </motion.div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
