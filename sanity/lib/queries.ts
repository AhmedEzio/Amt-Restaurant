import { groq } from 'next-sanity'

export const featuredMenuItemsQuery = groq`
  *[_type == "menuItem" && isFeatured == true] {
    _id,
    name,
    "slug": slug.current,
    price,
    "imageUrl": image.asset->url,
    description,
    "category": category->name
  }
`

export const allMenuItemsQuery = groq`
  *[_type == "menuItem"] {
    _id,
    name,
    "slug": slug.current,
    price,
    "imageUrl": image.asset->url,
    description,
    "category": category->name
  } | order(name asc)
`

export const allCategoriesQuery = groq`
  *[_type == "category"] {
    _id,
    name,
    "slug": slug.current
  } | order(name asc)
`

export const menuItemBySlugQuery = groq`
  *[_type == "menuItem" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    price,
    "imageUrl": image.asset->url,
    description,
    ingredients,
    "category": category->name
  }
`

export const relatedMenuItemsQuery = groq`
  *[_type == "menuItem" && category->name == $category && slug.current != $currentSlug][0...3] {
    _id,
    name,
    "slug": slug.current,
    price,
    "imageUrl": image.asset->url,
    description,
    "category": category->name
  } | order(name asc)
`

export const restaurantSettingsQuery = groq`
  *[_type == "restaurantSettings"][0] {
    restaurantName,
    address,
    phone,
    email,
    openingHours,
    googleMapsEmbedUrl,
    instagramUrl,
    facebookUrl,
    twitterUrl
  }
`
