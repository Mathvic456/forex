"use client"

import { SignupForm } from "@/components/auth/signup-form"
import { Header } from "@/components/layout/header"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex items-center justify-center min-h-screen pt-20">
        <SignupForm />
      </div>
    </div>
  )
}
