'use client'

import { ShoppingBag, X, Plus, Minus } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Cart() {
  const { items, removeItem, updateQuantity, isCartOpen, setIsCartOpen } = useCart()
  const pathname = usePathname()

  // Do not render the cart inside the studio
  if (pathname?.startsWith('/studio')) {
    return null
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0)

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetTrigger className="relative p-2 text-foreground hover:text-primary transition-colors focus:outline-none">
        <ShoppingBag size={24} />
        {itemCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-primary-foreground bg-primary rounded-full transform translate-x-1/4 -translate-y-1/4">
            {itemCount}
          </span>
        )}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md bg-background border-l border-border flex flex-col p-0">
        <SheetHeader className="p-6 border-b border-border text-left">
          <SheetTitle className="font-serif text-2xl font-bold tracking-wider text-primary">YOUR CART</SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground space-y-4">
              <ShoppingBag size={48} className="opacity-20" />
              <p>Your cart is empty.</p>
              <Button 
                variant="outline" 
                className="text-primary border-primary hover:bg-primary/10 rounded-none uppercase tracking-wider"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Browsing
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item._id} className="flex gap-4 border-b border-border pb-6">
                <div className="relative w-24 h-24 bg-muted flex-shrink-0">
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No image</div>
                  )}
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start">
                    {item.slug ? (
                      <Link 
                        href={`/menu/${item.slug}`} 
                        onClick={() => setIsCartOpen(false)}
                        className="font-serif font-bold text-lg hover:text-primary transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <span className="font-serif font-bold text-lg line-clamp-1">
                        {item.name}
                      </span>
                    )}
                    <button 
                      onClick={() => removeItem(item._id)}
                      className="text-muted-foreground hover:text-destructive transition-colors ml-2"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="text-primary font-semibold mt-1">${item.price.toFixed(2)}</div>
                  
                  <div className="mt-auto flex items-center gap-3 pt-2">
                    <div className="flex items-center border border-border">
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="p-1 hover:bg-muted transition-colors text-foreground"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="p-1 hover:bg-muted transition-colors text-foreground"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-6 bg-card">
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-semibold uppercase tracking-wider">Total</span>
              <span className="text-2xl font-serif font-bold text-primary">${totalPrice.toFixed(2)}</span>
            </div>
            <Button className="w-full rounded-none h-14 text-lg font-semibold uppercase tracking-widest bg-primary text-primary-foreground hover:bg-accent">
              Checkout
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
