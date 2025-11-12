"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"

interface ReturnScenario {
  timeframe: string
  months: number
  rate: number
  return: number
  total: number
}

export function ReturnsCalculator({ depositAmount }: { depositAmount: number }) {
  const [scenarios, setScenarios] = useState<ReturnScenario[]>([])

  useEffect(() => {
    if (depositAmount > 0) {
      const annualRate = 0.185 // 18.5% annual
      setScenarios([
        {
          timeframe: "3 Months",
          months: 3,
          rate: (annualRate / 12) * 3,
          return: depositAmount * (annualRate / 12) * 3,
          total: depositAmount * (1 + (annualRate / 12) * 3),
        },
        {
          timeframe: "6 Months",
          months: 6,
          rate: (annualRate / 12) * 6,
          return: depositAmount * (annualRate / 12) * 6,
          total: depositAmount * (1 + (annualRate / 12) * 6),
        },
        {
          timeframe: "1 Year",
          months: 12,
          rate: annualRate,
          return: depositAmount * annualRate,
          total: depositAmount * (1 + annualRate),
        },
      ])
    }
  }, [depositAmount])

  if (depositAmount <= 0) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Expected Returns</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {scenarios.map((scenario) => (
            <div key={scenario.months} className="border border-border rounded-lg p-3 bg-secondary/5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">{scenario.timeframe}</span>
                <span className="text-sm text-green-600 font-semibold">
                  +${scenario.return.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{(scenario.rate * 100).toFixed(2)}% return</span>
                <span>Total: ${scenario.total.toLocaleString("en-US", { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          Based on 18.5% average annual returns. Actual returns may vary.
        </p>
      </CardContent>
    </Card>
  )
}
