"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function LandingHero() {
  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-full">
          <span className="text-sm font-semibold text-secondary">Elevate Your Trading</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
          Professional Forex Investment Management
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
          Experience institutional-grade forex trading with transparent returns, expert fund management, and secure
          portfolio tracking. Start building wealth today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
            <Link href="/signup">
              Start Investing Now
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/login">Sign In to Account</Link>
          </Button>
        </div>

        <div className="bg-gradient-to-b from-primary/5 to-transparent p-8 rounded-lg border border-border">
          <p className="text-sm text-muted-foreground mb-4">Trusted by thousands of investors worldwide</p>
          <div className="flex flex-wrap gap-6 justify-center text-center">
            <div>
              <p className="text-2xl font-bold text-primary">$2.5B+</p>
              <p className="text-xs text-muted-foreground">Assets Managed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">12,000+</p>
              <p className="text-xs text-muted-foreground">Active Investors</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">18.5%</p>
              <p className="text-xs text-muted-foreground">Average Returns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
