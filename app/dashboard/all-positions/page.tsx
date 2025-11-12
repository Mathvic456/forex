"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AllPositionsPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const router = useRouter()
  const positionsPerPage = 10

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

  const positions = user?.portfolio || []
  const totalPages = Math.ceil(positions.length / positionsPerPage)
  const startIndex = (currentPage - 1) * positionsPerPage
  const paginatedPositions = positions.slice(startIndex, startIndex + positionsPerPage)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto pb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">All Active Investment Positions</h1>
              <p className="text-muted-foreground mt-2">Total Positions: {positions.length}</p>
            </div>
            <Link href="/dashboard">
              <Button variant="outline">← Back to Dashboard</Button>
            </Link>
          </div>

          {paginatedPositions.length > 0 ? (
            <>
              <div className="space-y-4">
                {paginatedPositions.map((position: any) => (
                  <Card key={position.id}>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Currency Pair</p>
                          <p className="text-lg font-semibold">{position.currency}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Entry Price</p>
                          <p className="text-lg font-semibold">${position.entryPrice.toFixed(4)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Current Price</p>
                          <p className="text-lg font-semibold">${position.currentPrice.toFixed(4)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Amount Invested</p>
                          <p className="text-lg font-semibold">${position.amount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Profit/Loss</p>
                          <p
                            className={`text-lg font-semibold ${
                              position.profitLoss >= 0 ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {position.profitLoss >= 0 ? "+" : ""}${position.profitLoss.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-border">
                        <p
                          className={`text-sm font-medium ${
                            position.profitLoss >= 0 ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {position.profitLoss >= 0 ? "+" : ""}
                          {(((position.currentPrice - position.entryPrice) / position.entryPrice) * 100).toFixed(2)}%
                          Change
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          ) : (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">No active positions yet.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
