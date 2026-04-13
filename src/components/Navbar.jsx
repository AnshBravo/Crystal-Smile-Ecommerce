import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {useCart} from '../hooks/useCart'
import {motion, AnimatePresence} from 'framer-motion'



const Navbar = () => {
  const {cartCount} = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if(searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E8E8E4]">
      
      {/* Top announcement bar */}
      <div className="bg-[#1A1A1A] text-white text-center py-2 text-xs tracking-widest uppercase">
        Free shipping on orders over ₹999 — Use code CRYSTALSMILE
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Left — nav links */}
        <div className="hidden md:flex items-center gap-8">
          <Link 
            to="/products" 
            className="text-xs tracking-widest uppercase text-[#1A1A1A] hover:text-[#C9A96E] transition-colors"
          >
            Shop
          </Link>
          <Link 
            to="/products?category=whitening" 
            className="text-xs tracking-widest uppercase text-[#1A1A1A] hover:text-[#C9A96E] transition-colors"
          >
            Whitening
          </Link>
          <Link 
            to="/products?category=toothbrush" 
            className="text-xs tracking-widest uppercase text-[#1A1A1A] hover:text-[#C9A96E] transition-colors"
          >
            Brushes
          </Link>
        </div>

        {/* Center — logo */}
        <Link 
          to="/" 
          className="text-2xl tracking-[0.3em] uppercase font-light text-[#1A1A1A]"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Crystal Smile
        </Link>

        {/* Right — icons */}
        <div className="flex items-center gap-6">
          
          {/* Search */}
          <button 
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-[#1A1A1A] hover:text-[#C9A96E] transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </button>

          {/* Account */}
          <Link 
            to="/profile"
            className="text-[#1A1A1A] hover:text-[#C9A96E] transition-colors hidden md:block"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </Link>

          {/* Cart */}
          <Link 
            to="/cart"
            className="text-[#1A1A1A] hover:text-[#C9A96E] transition-colors relative"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            {/* Cart count badge — wired to CartContext later */}
            <AnimatePresence>
        {cartCount > 0 && (
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            key={cartCount} // Key change triggers animation on every count update
            className="absolute -top-2 -right-2 bg-[#C9A96E] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium"
          >
            {cartCount}
          </motion.span>
        )}
      </AnimatePresence>
          </Link>

          {/* Mobile menu button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#1A1A1A]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d={menuOpen ? "M6 18 18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Search bar — slides down */}
      {searchOpen && (
        <div className="border-t border-[#E8E8E4] px-6 py-4 bg-white">
          <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-3">
            <input
              type="text"
              placeholder="Search for toothpaste, whitening strips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="flex-1 border-b border-[#1A1A1A] pb-2 text-sm outline-none placeholder:text-[#6B6B6B] bg-transparent"
            />
            <button 
              type="submit"
              className="text-xs tracking-widest uppercase text-[#C9A96E] hover:text-[#1A1A1A] transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#E8E8E4] bg-white px-6 py-6 flex flex-col gap-6">
          <Link to="/products" onClick={() => setMenuOpen(false)} className="text-xs tracking-widest uppercase text-[#1A1A1A]">Shop All</Link>
          <Link to="/products?category=whitening" onClick={() => setMenuOpen(false)} className="text-xs tracking-widest uppercase text-[#1A1A1A]">Whitening</Link>
          <Link to="/products?category=toothbrush" onClick={() => setMenuOpen(false)} className="text-xs tracking-widest uppercase text-[#1A1A1A]">Brushes</Link>
          <Link to="/products?category=toothpaste" onClick={() => setMenuOpen(false)} className="text-xs tracking-widest uppercase text-[#1A1A1A]">Toothpaste</Link>
          <Link to="/profile" onClick={() => setMenuOpen(false)} className="text-xs tracking-widest uppercase text-[#1A1A1A]">Account</Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)} className="text-xs tracking-widest uppercase text-[#1A1A1A]">Cart</Link>
        </div>
      )}

    </nav>
  )
}

export default Navbar