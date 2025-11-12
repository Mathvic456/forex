"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="pt-20 px-4 sm:px-6 lg:px-8 flex-grow">
        <div className="max-w-4xl mx-auto py-12">
          <Link href="/">
            <Button variant="outline" className="mb-8 bg-transparent">
              ← Back Home
            </Button>
          </Link>

          <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>1. Introduction</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  ForexElite ("we" or "us" or "our") operates the ForexElite platform (the "Site"). This page informs
                  you of our policies regarding the collection, use, and disclosure of personal data when you use our
                  Service and the choices you have associated with that data.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2. Information Collection and Use</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  We collect several different types of information for various purposes to provide and improve our
                  Service.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Personal Data: Email address, name, phone number, address</li>
                  <li>Usage Data: Browser type, IP address, pages visited, time spent on pages</li>
                  <li>Financial Data: Investment amounts, portfolio information, transaction history</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>3. Security of Data</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  The security of your data is important to us but remember that no method of transmission over the
                  Internet or method of electronic storage is 100% secure. While we strive to use commercially
                  acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>4. Data Protection Rights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Access your personal data</li>
                  <li>Request correction of your personal data</li>
                  <li>Request erasure of your personal data</li>
                  <li>Restrict processing of your personal data</li>
                  <li>Request transfer of your personal data</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>5. Changes to This Privacy Policy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the
                  new Privacy Policy on this page and updating the "effective date" at the top of this Privacy Policy.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>6. Contact Us</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>If you have any questions about this Privacy Policy, please contact us at:</p>
                <p>Email: privacy@forexelite.com</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
