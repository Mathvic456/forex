import { LandingHero } from "@/components/landing/hero"
import { LandingFeatures } from "@/components/landing/features"
import { LandingStats } from "@/components/landing/stats"
import { LandingCTA } from "@/components/landing/cta"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { TrustBadges } from "@/components/landing/trust-badges"
import { Testimonials } from "@/components/landing/testimonials"
import { FAQ } from "@/components/landing/faq"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <LandingHero />
      <LandingFeatures />
      <LandingStats />
      <TrustBadges />
      <Testimonials />
      <FAQ />
      <LandingCTA />
      <Footer />
    </div>
  )
}
