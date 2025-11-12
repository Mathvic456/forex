"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Copy, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function DepositConfirmationPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [depositAmount, setDepositAmount] = useState<number>(0)
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const amount = sessionStorage.getItem("pendingDepositAmount")
    if (!amount) {
      router.push("/dashboard")
      return
    }
    setDepositAmount(Number.parseFloat(amount))
  }, [router])

  const cryptoAddresses = {
    Bitcoin: "1A1z7agoat7QygZf5KNVsK5w7NmSP5J7Q1",
    Ethereum: "0x32Be343B94f860124dC4fEe278FADBD03102C894",
    USDT: "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE",
  }

  const handleCopyAddress = (address: string, coin: string) => {
    navigator.clipboard.writeText(address)
    toast({
      title: "Copied!",
      description: `${coin} address copied to clipboard`,
    })
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDepositSent = () => {
    setShowConfirmationModal(true)
  }

  const handleConfirmation = () => {
    // Update user balance
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}")
    currentUser.balance = (currentUser.balance || 0) + depositAmount
    currentUser.deposits = currentUser.deposits || []
    currentUser.deposits.push({
      id: Date.now().toString(),
      amount: depositAmount,
      date: new Date().toISOString().split("T")[0],
      status: "pending",
    })

    localStorage.setItem("currentUser", JSON.stringify(currentUser))
    sessionStorage.removeItem("pendingDepositAmount")

    setShowConfirmationModal(false)
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto space-y-8 pb-12">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Complete Your Deposit</h1>
            <p className="text-muted-foreground">
              Send {depositAmount.toLocaleString("en-US", { style: "currency", currency: "USD" })} to one of the
              addresses below
            </p>
          </div>

          {/* Deposit Amount Card */}
          <Card className="border-secondary bg-secondary/5">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Total Deposit Amount</p>
                <p className="text-4xl font-bold text-secondary">
                  ${depositAmount.toLocaleString("en-US", { maximumFractionDigits: 2 })}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Crypto Addresses */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Send Funds To</h2>
            {Object.entries(cryptoAddresses).map(([coin, address]) => (
              <Card key={coin}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{coin}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="bg-muted p-3 rounded-lg break-all text-sm font-mono">{address}</div>
                  <Button onClick={() => handleCopyAddress(address, coin)} variant="outline" className="w-full gap-2">
                    <Copy className="w-4 h-4" />
                    {copied ? "Copied!" : "Copy Address"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Important Notice */}
          <Card className="border-yellow-500/20 bg-yellow-50/5">
            <CardContent className="pt-6 space-y-2">
              <p className="text-sm font-semibold text-foreground">Important:</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Only send crypto to the address matching your chosen coin</li>
                <li>Ensure the amount matches exactly</li>
                <li>Transactions may take 15-30 minutes to confirm</li>
                <li>Do not send from exchange accounts directly</li>
              </ul>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleDepositSent}
              className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground h-11"
            >
              I Have Sent the Deposit
            </Button>
            <Button
              onClick={() => {
                sessionStorage.removeItem("pendingDepositAmount")
                router.push("/dashboard")
              }}
              variant="outline"
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Dialog open={showConfirmationModal} onOpenChange={setShowConfirmationModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <DialogTitle className="text-center text-xl">Deposit Received!</DialogTitle>
            <DialogDescription className="text-center mt-4">
              <div className="space-y-4">
                <div className="text-foreground font-medium">
                  We will send you a mail once we have confirmed your deposit
                </div>
                <div className="text-sm text-muted-foreground">
                  Your deposit of {depositAmount.toLocaleString("en-US", { style: "currency", currency: "USD" })} is
                  being processed. You'll receive a confirmation email shortly.
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
          <Button
            onClick={handleConfirmation}
            className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            Back to Dashboard
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
