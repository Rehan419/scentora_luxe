"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { products, collections } from "@/lib/products"
import { useCart } from "@/lib/cart-context"
import { ShoppingCart } from "lucide-react"
import { useState } from "react"

export default function CollectionsPage() {
  const { addToCart } = useCart()
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null)
  const [addedToCart, setAddedToCart] = useState<number | null>(null)

  const filteredProducts = selectedCollection ? products.filter((p) => p.collection === selectedCollection) : products

  const handleAddToCart = (product: (typeof products)[0]) => {
    addToCart(product)
    setAddedToCart(product.id)
    setTimeout(() => setAddedToCart(null), 2000)
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              {"Our "}
              <span className="bg-gradient-to-r from-primary via-gold-light to-primary bg-clip-text text-transparent">
                Collections
              </span>
            </h1>
            <p className="text-xl text-muted-foreground font-mono max-w-3xl mx-auto leading-relaxed">
              {"Discover exquisite fragrances crafted for those who appreciate the finer things in life"}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button
              variant={selectedCollection === null ? "default" : "outline"}
              onClick={() => setSelectedCollection(null)}
              className="font-mono"
            >
              All Products
            </Button>
            {collections.map((collection) => (
              <Button
                key={collection.id}
                variant={selectedCollection === collection.name ? "default" : "outline"}
                onClick={() => setSelectedCollection(collection.name)}
                className="font-mono"
              >
                {collection.name}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden border-border hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                </div>

                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-xl font-bold text-primary">${product.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-mono mb-1">{product.collection}</p>
                  <p className="text-sm text-muted-foreground font-mono mb-4">{product.size}</p>
                  <p className="text-muted-foreground font-mono leading-relaxed mb-4">{product.description}</p>
                  <Button
                    className="w-full"
                    onClick={() => handleAddToCart(product)}
                    disabled={addedToCart === product.id}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    {addedToCart === product.id ? "Added to Cart!" : "Add to Cart"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
