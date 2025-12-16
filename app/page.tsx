import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Sparkles, Crown, Award } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center lg:px-8">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block animate-shimmer">
              <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance">
              <span className="block text-foreground">Luxury That</span>
              <span className="block bg-gradient-to-r from-primary via-gold-light to-primary bg-clip-text text-transparent animate-shimmer">
                Lingers
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground font-mono leading-relaxed">
              {
                "Discover the art of exquisite fragrance with Scentora Luxe. Where every scent tells a story of elegance, exclusivity, and timeless sophistication."
              }
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <Link href="/collections">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-glow font-mono"
                >
                  Explore Collection
                </Button>
              </Link>

              <Link href="/membership">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 font-mono bg-transparent"
                >
                  Join the Luxe Circle
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-20 animate-float">
            <img
              src="/luxury-gold-perfume-bottle-elegant-black-backgroun.jpg"
              alt="Scentora Luxe Signature Perfume"
              className="mx-auto h-96 object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {"The Essence of "}
              <span className="bg-gradient-to-r from-primary via-gold-light to-primary bg-clip-text text-transparent">
                Luxury
              </span>
            </h2>
            <p className="text-muted-foreground font-mono text-lg max-w-2xl mx-auto">
              {"Experience the hallmarks of true sophistication"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-xl bg-background border border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/20">
              <div className="mb-6 inline-block p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Crown className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Elegance</h3>
              <p className="text-muted-foreground font-mono leading-relaxed">
                {"Meticulously crafted fragrances that embody refined taste and timeless beauty."}
              </p>
            </div>

            <div className="group p-8 rounded-xl bg-background border border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/20">
              <div className="mb-6 inline-block p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Exclusivity</h3>
              <p className="text-muted-foreground font-mono leading-relaxed">
                {"Limited edition collections reserved for those who appreciate the extraordinary."}
              </p>
            </div>

            <div className="group p-8 rounded-xl bg-background border border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/20">
              <div className="mb-6 inline-block p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Long-lasting</h3>
              <p className="text-muted-foreground font-mono leading-relaxed">
                {"Premium ingredients ensuring your signature scent lingers from dawn to dusk."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-gold/5 to-primary/5" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            {"Experience Luxury Like Never Before"}
          </h2>
          <p className="text-lg text-muted-foreground font-mono mb-8 max-w-2xl mx-auto leading-relaxed">
            {
              "Join the Luxe Circle today and be the first to access our exclusive collections, special offers, and early launch notifications."
            }
          </p>
          <Link href="/membership">
            <Button
              size="lg"
              className="text-lg px-12 py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-mono"
            >
              Become a Member
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
