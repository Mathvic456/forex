"use client"

import { BarChart3, Lock, TrendingUp, Wallet, Clock, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "Expert Trading",
    description: "AI-powered trading strategies combined with expert fund managers for optimal returns.",
  },
  {
    icon: TrendingUp,
    title: "Transparent Returns",
    description: "Real-time portfolio tracking with detailed breakdowns of all investments and returns.",
  },
  {
    icon: Wallet,
    title: "Easy Deposits",
    description: "Multiple payment methods with instant verification and secure fund transfers.",
  },
  {
    icon: Lock,
    title: "Bank-Level Security",
    description: "Military-grade encryption and compliance with international financial regulations.",
  },
  {
    icon: Clock,
    title: "24/7 Trading",
    description: "Round-the-clock forex market access with automated portfolio rebalancing.",
  },
  {
    icon: ShieldCheck,
    title: "Risk Management",
    description: "Advanced hedging strategies and portfolio diversification to protect your capital.",
  },
]

export function LandingFeatures() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose ForexElite?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to invest confidently in the global forex market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="p-6 bg-background rounded-lg border border-border hover:border-secondary/50 transition"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
