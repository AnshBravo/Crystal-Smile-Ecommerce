import { motion } from 'framer-motion'
import { fadeUp } from '../utils/animations'

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name A–Z' },
]

const PRICE_RANGES = [
  { label: 'All Prices', value: [0, 5000] },
  { label: 'Under ₹300', value: [0, 300] },
  { label: '₹300 – ₹999', value: [300, 999] },
  { label: '₹1,000 – ₹2,499', value: [1000, 2499] },
  { label: '₹2,500 and above', value: [2500, 5000] },
]

const FilterSidebar = ({ sortBy, setSortBy, priceRange, setPriceRange, total }) => {
  return (
    <motion.aside
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      {/* Results count */}
      <p className="text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-8">
        {total} {total === 1 ? 'Product' : 'Products'}
      </p>

      {/* Sort */}
      <div className="mb-8">
        <p className="text-[10px] tracking-widest uppercase text-[#1A1A1A] mb-4">
          Sort By
        </p>
        <div className="space-y-2">
          {SORT_OPTIONS.map(option => (
            <button
              key={option.value}
              onClick={() => setSortBy(option.value)}
              className={`block w-full text-left text-xs transition-colors py-1 ${
                sortBy === option.value
                  ? 'text-[#C9A96E]'
                  : 'text-[#6B6B6B] hover:text-[#1A1A1A]'
              }`}
            >
              {sortBy === option.value && (
                <span className="mr-2 text-[#C9A96E]">—</span>
              )}
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-px bg-[#E8E8E4] mb-8" />

      {/* Price range */}
      <div className="mb-8">
        <p className="text-[10px] tracking-widest uppercase text-[#1A1A1A] mb-4">
          Price Range
        </p>
        <div className="space-y-2">
          {PRICE_RANGES.map(range => {
            const isActive =
              priceRange[0] === range.value[0] &&
              priceRange[1] === range.value[1]
            return (
              <button
                key={range.label}
                onClick={() => setPriceRange(range.value)}
                className={`block w-full text-left text-xs transition-colors py-1 ${
                  isActive
                    ? 'text-[#C9A96E]'
                    : 'text-[#6B6B6B] hover:text-[#1A1A1A]'
                }`}
              >
                {isActive && (
                  <span className="mr-2 text-[#C9A96E]">—</span>
                )}
                {range.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="h-px bg-[#E8E8E4] mb-8" />

      {/* Reset */}
      <button
        onClick={() => {
          setSortBy('default')
          setPriceRange([0, 5000])
        }}
        className="text-[10px] tracking-widest uppercase text-[#6B6B6B] hover:text-red-400 transition-colors"
      >
        Reset Filters
      </button>
    </motion.aside>
  )
}

export default FilterSidebar