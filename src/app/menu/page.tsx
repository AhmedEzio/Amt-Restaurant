import Image from 'next/image'
import Link from 'next/link'
import { client } from '../../../sanity/lib/client'
import { allMenuItemsQuery, allCategoriesQuery } from '../../../sanity/lib/queries'
import { Card, CardContent } from '@/components/ui/card'
import { AddToCartButton } from '@/components/AddToCartButton'

export const revalidate = 60

export default async function MenuPage() {
  const [menuItems, categories] = await Promise.all([
    client.fetch(allMenuItemsQuery),
    client.fetch(allCategoriesQuery)
  ])

  // Group items by category
  const groupedItems = categories.map((category: any) => {
    return {
      ...category,
      items: menuItems.filter((item: any) => item.category === category.name)
    }
  }).filter((category: any) => category.items.length > 0)

  return (
    <div className="flex flex-col w-full min-h-screen pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            OUR <span className="text-primary">MENU</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A celebration of flavors, meticulously crafted for the discerning palate.
          </p>
        </div>

        {groupedItems.length > 0 ? (
          <div className="space-y-24">
            {groupedItems.map((category: any) => (
              <section key={category._id}>
                <h2 className="text-3xl font-serif font-bold mb-8 pb-2 border-b border-border">
                  {category.name}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.items.map((dish: any) => (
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
              </section>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-20">
            Menu items will be displayed here once added to Sanity Studio.
          </div>
        )}
      </div>
    </div>
  )
}
