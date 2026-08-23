import { ChatProvider } from "./lib/chat"
import Nav from "./components/Nav"
import Hero from "./components/Hero"
import { LogoMarquee, Metrics } from "./components/LogoMarquee"
import Features from "./components/Features"
import HowItWorks from "./components/HowItWorks"
import Pricing from "./components/Pricing"
import Testimonials from "./components/Testimonials"
import FAQ from "./components/FAQ"
import CTA from "./components/CTA"
import Footer from "./components/Footer"
import ChatWidget from "./components/ChatWidget"

export default function App() {
  return (
    <ChatProvider>
      <div className="grain relative min-h-screen bg-paper text-ink antialiased">
        <Nav />
        <main>
          <Hero />
          <LogoMarquee />
          <Features />
          <Metrics />
          <HowItWorks />
          <Pricing />
          <Testimonials />
          <FAQ />
          <CTA />
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </ChatProvider>
  )
}
