'use client'

import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/button'

interface AddToCartButtonProps {
  item: {
    _id: string
    name: string
    price: number
    imageUrl?: string
    slug: string
  }
  className?: string
}

export function AddToCartButton({ item, className = '' }: AddToCartButtonProps) {
  const { addItem } = useCart()

  return (
    <Button
      onClick={(e) => {
        e.preventDefault() // prevent navigating if it's inside a link somehow
        e.stopPropagation()
        addItem(item)
      }}
      className={`rounded-none font-semibold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-accent ${className}`}
    >
      Add to Cart
    </Button>
  )
}
