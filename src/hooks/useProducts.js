import { useMemo } from 'react'
import products from '../data/products.json'

export const useProducts = ({ search = '', category = 'All', sortBy = 'default', priceRange = [0, 5000] }) => {

  const filtered = useMemo(() => {
    let result = [...products]

    // category filter
    if(category !== 'All') {
      result = result.filter(p =>
        p.category.toLowerCase() === category.toLowerCase()
      )
    }

    // search filter
    if(search.trim()) {
      const query = search.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    // price range filter
    result = result.filter(p =>
      p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // sort
    if(sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price)
    } else if(sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price)
    } else if(sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating)
    } else if(sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    }

    return result
  }, [search, category, sortBy, priceRange])

  return { products: filtered, total: filtered.length }
}