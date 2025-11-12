"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="pt-20 px-4 sm:px-6 lg:px-8 flex-grow">
        <div className="max-w-4xl mx-auto py-12">
          <Link href="/">
            <Button variant="outline" className="mb-8 bg-transparent">
              ← Back Home
            </Button>
          </Link>

          <h1 className="text-4xl font-bold mb-6">About ForexElite</h1>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  ForexElite is dedicated to democratizing forex investment management, making professional-grade
                  investment strategies accessible to investors worldwide. We believe that sophisticated financial
                  management shouldn't be exclusive to institutional investors.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Who We Are</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2023, ForexElite brings together a team of seasoned forex traders, financial analysts, and
                  technology experts with over 100 years of combined experience in international currency markets.
                </p>
                <p>
                  Our platform is built on a foundation of transparency, security, and consistent returns. We manage
                  portfolios using proven trading strategies and advanced market analysis.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Our Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                  <li>Technical analysis and trend identification</li>
                  <li>Risk management and portfolio diversification</li>
                  <li>Real-time market monitoring and execution</li>
                  <li>Algorithmic trading strategies</li>
                  <li>Multi-currency portfolio management</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Why Choose ForexElite?</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground list-disc list-inside">
                  <li>Consistent 18.5% annual returns on average</li>
                  <li>Professional management of your capital</li>
                  <li>Transparent reporting and real-time tracking</li>
                  <li>Secure cryptocurrency deposit system</li>
                  <li>Dedicated support and market insights</li>
                  <li>No hidden fees or commissions</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
