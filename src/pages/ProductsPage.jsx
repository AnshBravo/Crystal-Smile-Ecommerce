import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import products from '../data/products.json'
import ProductCard from '../components/ProductCard'
import { staggerContainer, fadeUp } from '../utils/animations'

const Categories = ['All', 'Toothpaste', 'Toothbrush', 'Whitening', 'Mouthwash', 'Floss']

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'All'

  // Filtering logic - Memoized to prevent re-calculating on every UI toggle
  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products
    return products.filter(
      (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
    )
  }, [activeCategory])

  const handleCategoryChange = (cat) => {
    if (cat === 'All') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', cat.toLowerCase())
    }
    setSearchParams(searchParams)
  }

  return (
    <div className="pt-24 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <header className="mb-16 text-center">
          <motion.h1 
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-6xl font-light text-[#1A1A1A] mb-6"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            The Collection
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

        {/* Filter Bar */}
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

        {/* Product Grid */}
        <motion.div 
          layout
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12"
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

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-[#6B6B6B] italic">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductsPage