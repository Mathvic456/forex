"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { DashboardHeader } from "@/components/dashboard/header"
import { PortfolioOverview } from "@/components/dashboard/portfolio-overview"
import { InvestmentPositions } from "@/components/dashboard/investment-positions"
import { DepositForm } from "@/components/dashboard/deposit-form"

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser")
    if (!currentUser) {
      router.push("/login")
    } else {
      setUser(JSON.parse(currentUser))
      setLoading(false)
    }
  }, [router])

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 px-4 sm:px-6 lg:px-8">
        <DashboardHeader user={user} />
        <div className="max-w-7xl mx-auto space-y-8 pb-12">
          <PortfolioOverview user={user} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <InvestmentPositions user={user} />
            </div>
            <div>
              <DepositForm user={user} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
