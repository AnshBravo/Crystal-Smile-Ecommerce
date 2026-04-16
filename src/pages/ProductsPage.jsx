import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import FilterSidebar from '../components/FilterSidebar'
import { useProducts } from '../hooks/useProducts'
import { staggerContainer, fadeUp } from '../utils/animations'

const Categories = ['All', 'Toothpaste', 'Toothbrush', 'Whitening', 'Mouthwash', 'Floss']

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'All'
  const searchQuery = searchParams.get('search') || ''

  const [sortBy, setSortBy] = useState('default')
  const [priceRange, setPriceRange] = useState([0, 5000])

  const { products: filteredProducts, total } = useProducts({
    search: searchQuery,
    category: activeCategory,
    sortBy,
    priceRange,
  })

  const handleCategoryChange = (cat) => {
    if(cat === 'All') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', cat.toLowerCase())
    }
    setSearchParams(searchParams)
  }

  return (
    <div className="pt-24 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <header className="mb-16 text-center">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-4xl md:text-6xl font-light text-[#1A1A1A] mb-6"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            {searchQuery ? `Results for "${searchQuery}"` : 'The Collection'}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[#6B6B6B] max-w-lg mx-auto text-sm leading-relaxed"
          >
            Professional-grade dental essentials designed for your morning
            and evening rituals. Clinically proven, aesthetic by design.
          </motion.p>
        </header>

        {/* Category filter bar */}
        <div className="flex flex-wrap justify-center gap-8 mb-16 border-b border-[#E8E8E4] pb-6">
          {Categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`text-[11px] uppercase tracking-[0.2em] transition-all duration-300 relative pb-2 ${
                activeCategory.toLowerCase() === cat.toLowerCase()
                  ? 'text-[#C9A96E]'
                  : 'text-[#6B6B6B] hover:text-[#1A1A1A]'
              }`}
            >
              {cat}
              {activeCategory.toLowerCase() === cat.toLowerCase() && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute bottom-0 left-0 w-full h-px bg-[#69490d]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Sidebar + Grid layout */}
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sidebar */}
          <div className="hidden lg:block w-48 shrink-0">
            <div className='sticky top-32'>
            <FilterSidebar
              sortBy={sortBy}
              setSortBy={setSortBy}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              total={total}
              />
              </div>
          </div>

          {/* Product grid */}
          <div className="flex-1">
            <motion.div
              layout
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-x-8 gap-y-12"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-24">
                <p className="text-[#6B6B6B] italic mb-4">No products found.</p>
                <button
                  onClick={() => {
                    setSortBy('default')
                    setPriceRange([0, 5000])
                    searchParams.delete('category')
                    searchParams.delete('search')
                    setSearchParams(searchParams)
                  }}
                  className="text-xs tracking-widest uppercase border-b border-[#1A1A1A] pb-0.5 hover:text-[#C9A96E] hover:border-[#C9A96E] transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsPage