import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { client } from '../../../../sanity/lib/client'
import { menuItemBySlugQuery, relatedMenuItemsQuery } from '../../../../sanity/lib/queries'
import { AddToCartButton } from '@/components/AddToCartButton'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronLeft } from 'lucide-react'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { slug } = await params

  const dish = await client.fetch(menuItemBySlugQuery, { slug })

  if (!dish) {
    notFound()
  }

  // Fetch related dishes from the same category, excluding the current one
  const relatedDishes = await client.fetch(relatedMenuItemsQuery, {
    category: dish.category,
    currentSlug: slug,
  })

  return (
    <div className="flex flex-col w-full min-h-screen pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Back Link */}
        <div className="mb-8">
          <Link href="/menu" className="inline-flex items-center text-sm font-semibold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
            <ChevronLeft size={16} className="mr-1" />
            Back to Menu
          </Link>
        </div>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-24">
          <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square bg-muted">
            {dish.imageUrl ? (
              <Image
                src={dish.imageUrl}
                alt={dish.name}
                fill
                priority
                className="object-cover border border-border"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                No image available
              </div>
            )}
          </div>
          
          <div className="flex flex-col pt-4">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest bg-primary/10 text-primary">
                {dish.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{dish.name}</h1>
            <div className="text-3xl text-primary font-bold mb-8">${dish.price.toFixed(2)}</div>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {dish.description}
            </p>

            {dish.ingredients && dish.ingredients.length > 0 && (
              <div className="mb-10">
                <h3 className="text-lg font-semibold uppercase tracking-widest mb-4 border-b border-border pb-2">Ingredients</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-muted-foreground">
                  {dish.ingredients.map((ingredient: string, index: number) => (
                    <li key={index} className="flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></span>
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto pt-8 border-t border-border">
              <AddToCartButton item={dish} className="w-full h-14 text-lg" />
            </div>
          </div>
        </div>

        {/* Related Dishes */}
        {relatedDishes && relatedDishes.length > 0 && (
          <section className="pt-16 border-t border-border">
            <h2 className="text-3xl font-serif font-bold mb-10 text-center">
              YOU MIGHT ALSO <span className="text-primary">LIKE</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedDishes.map((relatedDish: any) => (
                <Card key={relatedDish._id} className="bg-card border-border overflow-hidden rounded-none flex flex-col group hover:border-primary transition-colors duration-300">
                  <div className="relative h-64 w-full overflow-hidden">
                    {relatedDish.imageUrl ? (
                      <Image
                        src={relatedDish.imageUrl}
                        alt={relatedDish.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">No Image</div>
                    )}
                  </div>
                  <CardContent className="p-6 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold font-serif">{relatedDish.name}</h3>
                      <span className="text-primary font-semibold">${relatedDish.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-6 flex-grow line-clamp-2">
                      {relatedDish.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4">
                      {relatedDish.slug ? (
                        <Link href={`/menu/${relatedDish.slug}`} className="text-sm font-semibold text-primary uppercase tracking-wider hover:text-accent transition-colors">
                          View Details →
                        </Link>
                      ) : (
                        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                          Coming Soon
                        </span>
                      )}
                      <AddToCartButton item={relatedDish} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
