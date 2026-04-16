import { useState, useMemo, useRef, useEffect } from 'react'
import { Search, X, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import products from '../data/products.json'

const SearchBar = () => {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const searchRef = useRef(null)

  const results = useMemo(() => {
    if (!query.trim()) return []
    return products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.brand.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5)
  }, [query])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={searchRef} className="relative w-full">
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Search for toothpaste, whitening strips..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          autoFocus
          className="flex-1 border-b border-[#1A1A1A] pb-2 text-sm outline-none placeholder:text-[#6B6B6B] bg-transparent"
        />
        {query && (
          <button onClick={() => setQuery('')} className="text-[#6B6B6B] pb-2">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Results Dropdown - Added z-[100] and absolute positioning */}
      <AnimatePresence>
        {isFocused && query && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute top-full left-0 w-full bg-white border border-[#E8E8E4] shadow-2xl z-[100] mt-1"
          >
            {results.length > 0 ? (
              <div className="py-2">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    onClick={() => {
                      setIsFocused(false)
                      setQuery('')
                    }}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-[#F9F9F7] transition-colors"
                  >
                    <img src={product.image} alt="" className="w-10 h-12 object-cover bg-gray-50" />
                    <div className="flex-1">
                      <h4 className="text-xs font-medium text-[#1A1A1A]">{product.name}</h4>
                      <p className="text-[10px] text-[#6B6B6B] uppercase tracking-widest">{product.brand}</p>
                    </div>
                    <ArrowRight size={12} className="text-[#C9A96E]" />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-xs text-[#6B6B6B] italic">
                No results for "{query}"
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default SearchBar