import Image from 'next/image'
import Link from 'next/link'
import { client } from '../../sanity/lib/client'
import { featuredMenuItemsQuery } from '../../sanity/lib/queries'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { AddToCartButton } from '@/components/AddToCartButton'

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  const featuredDishes = await client.fetch(featuredMenuItemsQuery)

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1920"
            alt="Fine Dining"
            fill
            className="object-cover brightness-[0.4]"
            priority
          />
        </div>
        <div className="relative z-10 px-4 max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            A CULINARY <span className="text-primary">SYMPHONY</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the harmony of exquisite flavors, masterful technique, and unparalleled service in the heart of the city.
          </p>
          <div className="pt-8">
            <Link href="/menu" className={buttonVariants({ size: "lg", className: "rounded-none px-8 font-semibold uppercase tracking-wider" })}>
              Explore Our Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] w-full">
              <Image
                src="https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800"
                alt="Chef preparing a dish"
                fill
                className="object-cover border border-border"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">OUR <span className="text-primary">STORY</span></h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded with a passion for gastronomy, Amt Restaurant brings a modern twist to classic fine dining. Our executive chef crafts each dish as a unique work of art, utilizing only the freshest seasonal ingredients sourced from local artisans.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe that dining is not just about food, but about the memories created around the table. Join us for an unforgettable journey.
              </p>
              <Link href="/contact" className={buttonVariants({ variant: "outline", className: "rounded-none mt-4 text-primary border-primary hover:bg-primary/10 hover:text-primary" })}>
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Crowd Favorites */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">CROWD <span className="text-primary">FAVORITES</span></h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Curated selections that define our signature experience.
            </p>
          </div>
          
          {featuredDishes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredDishes.map((dish: any) => (
                <Card key={dish._id} className="bg-card border-border overflow-hidden rounded-none flex flex-col group hover:border-primary transition-colors duration-300">
                  <div className="relative h-64 w-full overflow-hidden">
                    {dish.imageUrl ? (
                      <Image
                        src={dish.imageUrl}
                        alt={dish.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">No Image</div>
                    )}
                  </div>
                  <CardContent className="p-6 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold font-serif">{dish.name}</h3>
                      <span className="text-primary font-semibold">${dish.price}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 flex-grow line-clamp-3">
                      {dish.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4">
                      {dish.slug ? (
                        <Link href={`/menu/${dish.slug}`} className="text-sm font-semibold text-primary uppercase tracking-wider hover:text-accent transition-colors">
                          View Details →
                        </Link>
                      ) : (
                        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                          Coming Soon
                        </span>
                      )}
                      <AddToCartButton item={dish} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-12">
              No featured dishes found. Add some in Sanity Studio!
            </div>
          )}
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-32 relative text-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1920"
            alt="Dining Table"
            fill
            className="object-cover brightness-[0.3]"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">RESERVE A <span className="text-primary">TABLE</span></h2>
          <p className="text-lg text-muted-foreground mb-10">
            Secure your spot for an evening of culinary brilliance. We recommend booking at least two weeks in advance.
          </p>
          <Link href="/contact" className={buttonVariants({ size: "lg", className: "rounded-none px-12 py-6 text-lg font-semibold uppercase tracking-widest bg-primary text-primary-foreground hover:bg-accent" })}>
            Book Now
          </Link>
        </div>
      </section>
    </div>
  )
}
