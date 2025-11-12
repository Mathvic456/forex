"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Chrome } from "lucide-react"

export function LoginForm() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const router = useRouter()
  const { toast } = useToast()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate login
    setTimeout(() => {
      const users = localStorage.getItem("users") || "[]"
      const usersList = JSON.parse(users) as any[]
      const user = usersList.find((u) => u.email === formData.email)

      if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user))
        toast({
          title: "Success",
          description: "Logged in successfully!",
        })
        router.push("/dashboard")
      } else {
        // Demo account
        if (formData.email === "demo@forex.com" && formData.password === "demo123") {
          const demoUser = {
            id: "demo-user",
            fullName: "Demo User",
            email: "demo@forex.com",
            balance: 50000,
            deposits: [{ id: "1", amount: 50000, date: "2025-01-01", status: "completed" }],
            portfolio: [
              {
                id: "p1",
                currency: "EUR/USD",
                amount: 25000,
                entryPrice: 1.085,
                currentPrice: 1.0945,
                profitLoss: 2300,
              },
              { id: "p2", currency: "GBP/USD", amount: 15000, entryPrice: 1.27, currentPrice: 1.285, profitLoss: 2250 },
              {
                id: "p3",
                currency: "USD/JPY",
                amount: 10000,
                entryPrice: 146.5,
                currentPrice: 145.8,
                profitLoss: -700,
              },
            ],
          }
          localStorage.setItem("currentUser", JSON.stringify(demoUser))
          toast({
            title: "Success",
            description: "Demo account logged in!",
          })
          router.push("/dashboard")
        } else {
          toast({
            title: "Error",
            description: "Invalid credentials. Try demo@forex.com / demo123",
            variant: "destructive",
          })
        }
      }
      setLoading(false)
    }, 1000)
  }

  const handleGoogleSignIn = () => {
    toast({
      title: "Google Sign In",
      description: "Redirecting to Google OAuth. See README_AUTH_SETUP.md for implementation details.",
    })
    // In production, this would call: window.location.href = '/api/auth/google'
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Access your investment portfolio</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Email</label>
            <Input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <p className="text-xs text-muted-foreground mt-1">Demo: demo@forex.com</p>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Password</label>
            <Input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <p className="text-xs text-muted-foreground mt-1">Demo: demo123</p>
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-4 space-y-3">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-muted"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>
          <Button type="button" variant="outline" className="w-full bg-transparent" onClick={handleGoogleSignIn}>
            <Chrome className="mr-2 h-4 w-4" />
            Sign In with Google
          </Button>
        </div>

        <p className="text-sm text-center mt-4 text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/signup" className="text-primary hover:underline">
            Create one
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
