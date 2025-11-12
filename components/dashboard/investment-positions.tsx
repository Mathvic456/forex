"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export function InvestmentPositions({ user }: { user: any }) {
  const positions = user?.portfolio || []
  const displayedPositions = positions.slice(0, 3)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Active Investment Positions</CardTitle>
          <Link href="/dashboard/all-positions">
            <button className="text-sm text-secondary hover:text-secondary/80 font-medium transition">See All →</button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayedPositions.length > 0 ? (
            <div className="space-y-4">
              {displayedPositions.map((position: any) => (
                <div
                  key={position.id}
                  className="border border-border rounded-lg p-4 hover:border-secondary/50 transition"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{position.currency}</h3>
                      <p className="text-sm text-muted-foreground">Entry: ${position.entryPrice.toFixed(4)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg">${position.amount.toLocaleString()}</p>
                      <p
                        className={`text-sm font-medium ${position.profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {position.profitLoss >= 0 ? "+" : ""}${position.profitLoss.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Current Price</p>
                      <p className="font-semibold">${position.currentPrice.toFixed(4)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Change</p>
                      <p className={`font-semibold ${position.profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {(((position.currentPrice - position.entryPrice) / position.entryPrice) * 100).toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              No active positions yet. Make a deposit to start trading.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
