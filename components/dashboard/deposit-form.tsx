"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { ReturnsCalculator } from "./returns-calculator"

export function DepositForm({ user }: { user: any }) {
  const [depositAmount, setDepositAmount] = useState("")
  const router = useRouter()
  const { toast } = useToast()

  const handleDeposit = () => {
    if (!depositAmount || isNaN(Number.parseFloat(depositAmount))) {
      toast({
        title: "Error",
        description: "Please enter a valid amount",
        variant: "destructive",
      })
      return
    }

    const amount = Number.parseFloat(depositAmount)
    if (amount < 100) {
      toast({
        title: "Error",
        description: "Minimum deposit is $100",
        variant: "destructive",
      })
      return
    }

    sessionStorage.setItem("pendingDepositAmount", amount.toString())
    router.push("/dashboard/deposit-confirmation")
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Make a Deposit</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Deposit Amount (USD)</label>
            <Input
              type="number"
              placeholder="10,000"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              min="100"
              step="100"
            />
            <p className="text-xs text-muted-foreground mt-1">Minimum deposit: $100</p>
          </div>

          <Button
            onClick={handleDeposit}
            className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            disabled={!depositAmount}
          >
            Confirm Deposit
          </Button>
        </CardContent>
      </Card>

      <ReturnsCalculator depositAmount={Number.parseFloat(depositAmount) || 0} />
    </div>
  )
}
