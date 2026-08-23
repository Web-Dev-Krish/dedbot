import { useEffect, useState } from "react"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { Menu, X } from "lucide-react"
import { NAV_LINKS } from "../lib/content"
import { useChat } from "../lib/chat"
import { Logo, EASE } from "./primitives"

export default function Nav() {
  const { openChat } = useChat()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, mass: 0.4 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled ? "border-b border-line bg-paper/80 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-3 px-5 sm:h-[72px] sm:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <Logo className="h-8 w-8" />
            <span className="font-mono text-[15px] font-medium lowercase tracking-[-0.02em]">
              dedbot
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative rounded-full px-4 py-2 text-[14px] text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={openChat}
              className="hidden items-center gap-2 rounded-full border border-line-2 px-4 py-2.5 text-[13px] font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink xl:inline-flex"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-soft-ping rounded-full bg-mint" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
              </span>
              Try the bot
            </button>

            <a
              href="#pricing"
              className="hidden rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(16,16,16,0.6)] sm:inline-flex"
            >
              Start free
            </a>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-2 sm:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX: progress }}
          className="h-px origin-left bg-gradient-to-r from-accent via-ink to-accent"
        />
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mx-4 mt-2 overflow-hidden rounded-3xl border border-line bg-paper/95 p-3 shadow-[0_30px_80px_-30px_rgba(16,16,16,0.35)] backdrop-blur-xl sm:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-4 py-3.5 text-[15px] text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2 border-t border-line pt-3">
              <button
                onClick={() => {
                  setMenuOpen(false)
                  openChat()
                }}
                className="flex-1 rounded-full border border-line-2 px-4 py-3 text-[14px] font-medium"
              >
                Try the bot
              </button>
              <a
                href="#pricing"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-full bg-ink px-4 py-3 text-center text-[14px] font-medium text-paper"
              >
                Start free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
