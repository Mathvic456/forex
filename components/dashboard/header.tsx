"use client"

import { Button } from "@/components/ui/button"
import { LogOut, Lock, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export function DashboardHeader({ user }: { user: any }) {
  const router = useRouter()
  const { toast } = useToast()

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    })
    router.push("/")
  }

  return (
    <div className="py-8 flex items-center justify-between flex-wrap gap-4">
      <div>
        <h1 className="text-3xl font-bold">Welcome back, {user?.fullName}!</h1>
        <p className="text-muted-foreground mt-2">Manage your forex investments</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm">
          <Lock className="w-4 h-4 text-green-500" />
          <span className="text-muted-foreground">256-bit SSL</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span className="text-muted-foreground">Verified</span>
        </div>
        <Button variant="outline" size="sm" onClick={handleLogout}>
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  )
}
