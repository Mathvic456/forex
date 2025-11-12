"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function LandingCTA() {
  return (
    <section id="cta" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Invest?</h2>
        <p className="text-lg text-muted-foreground mb-8">
          Join thousands of successful investors. Create your account and make your first deposit today.
        </p>
        <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
          <Link href="/signup">
            Create Free Account
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
