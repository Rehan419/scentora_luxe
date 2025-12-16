"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { User, Mail } from "lucide-react"

export default function AccountPage() {
  const { user, logout, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/signin")
    }
  }, [isAuthenticated, router])

  if (!user) return null

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-foreground mb-12 text-center">
            <span className="bg-gradient-to-r from-primary via-gold-light to-primary bg-clip-text text-transparent">
              My Account
            </span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-border hover:border-primary transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground font-mono mb-1">Name</p>
                  <p className="text-lg font-bold text-foreground">{user.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-mono mb-1">Email</p>
                  <p className="text-lg font-bold text-foreground flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    {user.email}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary transition-all duration-300">
              <CardHeader>
                <CardTitle>Account Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full bg-transparent" onClick={() => router.push("/collections")}>
                  Browse Collections
                </Button>
                <Button variant="outline" className="w-full bg-transparent" onClick={() => router.push("/membership")}>
                  View Membership Benefits
                </Button>
                <Button variant="destructive" className="w-full" onClick={logout}>
                  Sign Out
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
