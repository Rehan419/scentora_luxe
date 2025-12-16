"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              {"Get in "}
              <span className="bg-gradient-to-r from-primary via-gold-light to-primary bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto leading-relaxed">
              {"We'd love to hear from you. Reach out to us for inquiries, collaborations, or just to say hello."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <Card className="border-border hover:border-primary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8 text-center">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-4">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Email Us</h3>
                <p className="text-muted-foreground font-mono">contact@sentoraluxe.com</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8 text-center">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-4">
                  <Phone className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Call Us</h3>
                <p className="text-muted-foreground font-mono">+1 (555) 123-4567</p>
              </CardContent>
            </Card>

            <Card className="border-border hover:border-primary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8 text-center">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Visit Us</h3>
                <p className="text-muted-foreground font-mono">123 Luxury Avenue, Suite 456</p>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="border-2 border-primary/20 shadow-2xl shadow-primary/10">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center">{"Send Us a Message"}</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2 font-mono">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className="h-12 border-2 border-border focus:border-primary transition-colors font-mono"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2 font-mono">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="h-12 border-2 border-border focus:border-primary transition-colors font-mono"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2 font-mono">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="What can we help you with?"
                      value={formData.subject}
                      onChange={handleChange}
                      className="h-12 border-2 border-border focus:border-primary transition-colors font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2 font-mono">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={handleChange}
                      className="min-h-[150px] border-2 border-border focus:border-primary transition-colors font-mono"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-[1.02] font-mono"
                  >
                    {submitted ? "Message Sent!" : "Send Message"}
                  </Button>
                </form>

                {submitted && (
                  <p className="text-center text-primary font-mono mt-6 animate-fade-in">
                    {"Thank you for contacting us! We'll get back to you within 24 hours."}
                  </p>
                )}
              </CardContent>
            </Card>

            <div className="mt-12 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-6">Follow Us</h3>
              <div className="flex justify-center gap-6">
                <a
                  href="#"
                  className="p-4 rounded-full bg-card border-2 border-border hover:border-primary text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="p-4 rounded-full bg-card border-2 border-border hover:border-primary text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="p-4 rounded-full bg-card border-2 border-border hover:border-primary text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Twitter className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="p-4 rounded-full bg-card border-2 border-border hover:border-primary text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                >
                  <Mail className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
