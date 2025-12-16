import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Sparkles, Heart, Globe } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-20 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              {"The "}
              <span className="bg-gradient-to-r from-primary via-gold-light to-primary bg-clip-text text-transparent">
                Scentora Luxe
              </span>
              {" Story"}
            </h1>
            <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto leading-relaxed">
              {"A journey of passion, craftsmanship, and the pursuit of olfactory perfection"}
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">{"Our Heritage"}</h2>
              <p className="text-muted-foreground font-mono leading-relaxed text-lg">
                {
                  "Founded on the principles of excellence and artistry, Scentora Luxe represents the pinnacle of premium fragrance creation. Each perfume is a masterpiece, meticulously crafted to capture the essence of sophistication and luxury."
                }
              </p>
              <p className="text-muted-foreground font-mono leading-relaxed text-lg">
                {
                  "We believe that fragrance is more than just a scent—it's an expression of identity, a memory waiting to be made, and a statement of refined taste. Our commitment to using only the finest ingredients from around the world ensures that every bottle tells a unique story."
                }
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-gold/20 rounded-2xl blur-3xl" />
              <img
                src="/luxury-perfume-ingredients-gold-accents-elegant.jpg"
                alt="Luxury perfume ingredients"
                className="relative rounded-2xl shadow-2xl w-full object-cover"
              />
            </div>
          </div>

          {/* Values Section */}
          <div className="py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">{"Our Core Values"}</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-xl">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-6">
                  <Sparkles className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Excellence</h3>
                <p className="text-muted-foreground font-mono leading-relaxed">
                  {
                    "We pursue perfection in every aspect, from ingredient selection to bottle design, ensuring unparalleled quality."
                  }
                </p>
              </div>

              <div className="text-center p-8 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-xl">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-6">
                  <Heart className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Passion</h3>
                <p className="text-muted-foreground font-mono leading-relaxed">
                  {
                    "Our master perfumers pour their hearts into creating fragrances that evoke emotion and inspire memories."
                  }
                </p>
              </div>

              <div className="text-center p-8 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-xl">
                <div className="inline-block p-4 rounded-full bg-primary/10 mb-6">
                  <Globe className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Sustainability</h3>
                <p className="text-muted-foreground font-mono leading-relaxed">
                  {"We source responsibly and support ethical practices, ensuring luxury that respects our planet."}
                </p>
              </div>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="mt-20 p-12 rounded-2xl bg-gradient-to-br from-primary/5 via-gold/5 to-primary/5 border border-primary/20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-xl text-muted-foreground font-mono max-w-4xl mx-auto leading-relaxed">
              {
                "To create exceptional fragrances that transcend time, empower individuals, and celebrate the art of luxury living. Every bottle of Scentora Luxe is a testament to our unwavering commitment to elegance, exclusivity, and lasting impressions."
              }
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
