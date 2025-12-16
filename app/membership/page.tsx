"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Crown, Gift, Bell, Sparkles } from "lucide-react"

export default function MembershipPage() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setTimeout(() => {
        setEmail("")
        setSubmitted(false)
      }, 3000)
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              {"Join the "}
              <span className="bg-gradient-to-r from-primary via-gold-light to-primary bg-clip-text text-transparent">
                Luxe Circle
              </span>
            </h1>
            <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto leading-relaxed">
              {"Become part of an exclusive community and enjoy privileged access to our finest creations"}
            </p>
          </div>

          {/* Benefits Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="border-border hover:border-primary transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-4">
                  <Crown className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Early Access</h3>
                <p className="text-sm text-muted-foreground font-mono">{"Be first to discover new collections"}</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-4">
                  <Gift className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Exclusive Offers</h3>
                <p className="text-sm text-muted-foreground font-mono">{"Special discounts for members only"}</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-4">
                  <Bell className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Launch Alerts</h3>
                <p className="text-sm text-muted-foreground font-mono">{"Never miss a new release"}</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">VIP Events</h3>
                <p className="text-sm text-muted-foreground font-mono">{"Invitations to exclusive experiences"}</p>
              </CardContent>
            </Card>
          </div>

          {/* Newsletter Signup */}
          <div className="max-w-2xl mx-auto">
            <Card className="border-primary/20 shadow-xl shadow-primary/10">
              <CardContent className="p-12">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-foreground mb-4">{"Subscribe to Our Newsletter"}</h2>
                  <p className="text-muted-foreground font-mono leading-relaxed">
                    {
                      "Enter your email to join the Luxe Circle and receive exclusive updates, early access to new collections, and special offers."
                    }
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-14 text-lg font-mono border-2 border-border focus:border-primary transition-colors"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-[1.02] font-mono"
                  >
                    {submitted ? "Welcome to the Luxe Circle!" : "Join the Luxe Circle"}
                  </Button>
                </form>

                {submitted && (
                  <p className="text-center text-primary font-mono mt-4 animate-fade-in">
                    {"Thank you for joining! Check your email for confirmation."}
                  </p>
                )}

                <p className="text-center text-sm text-muted-foreground font-mono mt-6">
                  {
                    "By subscribing, you agree to receive marketing emails from Scentora Luxe. You can unsubscribe at any time."
                  }
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
