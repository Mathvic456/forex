"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Wallet, PieChart } from "lucide-react"

export function PortfolioOverview({ user }: { user: any }) {
  const totalInvested = user?.balance || 0
  const totalProfitLoss = user?.portfolio?.reduce((sum: number, pos: any) => sum + (pos.profitLoss || 0), 0) || 0
  const totalValue = totalInvested + totalProfitLoss
  const returnPercentage = totalInvested > 0 ? ((totalProfitLoss / totalInvested) * 100).toFixed(2) : "0.00"

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
          <Wallet className="h-4 w-4 text-secondary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}</div>
          <p className="text-xs text-muted-foreground mt-1">Your total portfolio value</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Profit/Loss</CardTitle>
          <TrendingUp className="h-4 w-4 text-secondary" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${totalProfitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
            ${totalProfitLoss.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <p className={`text-xs mt-1 ${totalProfitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
            {totalProfitLoss >= 0 ? "+" : ""}
            {returnPercentage}% return
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Positions</CardTitle>
          <PieChart className="h-4 w-4 text-secondary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{user?.portfolio?.length || 0}</div>
          <p className="text-xs text-muted-foreground mt-1">Currency pairs trading</p>
        </CardContent>
      </Card>
    </div>
  )
}
