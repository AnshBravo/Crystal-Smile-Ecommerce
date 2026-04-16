import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ShoppingBag, Star, Check, Plus, Minus } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { useToast } from '../hooks/useToast'

const ProductCard = ({ product }) => {
  const { cart, addToCart, updateQuantity, removeFromCart } = useCart()
  const { showToast } = useToast()

  // Find the item in the cart to get its current quantity
  const cartItem = cart.find((item) => item.id === product.id)
  const isInCart = !!cartItem

  const handleAddToCart = (e) => {
    e.preventDefault() 
    addToCart(product)
    showToast(`${product.name} added to Bag!`, 'success')
  }

  const handleIncrement = (e) => {
    e.preventDefault() // Prevents link navigation
    updateQuantity(product.id, 1)
  }

  const handleDecrement = (e) => {
    e.preventDefault() // Prevents link navigation
    if (cartItem.quantity === 1) {
      removeFromCart(product.id)
      showToast(`${product.name} removed from bag`, 'success')
    } else {
      updateQuantity(product.id, -1)
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      {/* Image Container */}
      <div className="block overflow-hidden bg-[#F9F9F7] rounded-sm relative">
        <Link to={`/products/${product.id}`}>
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 pointer-events-none">
          {product.bestseller && (
            <span className="bg-white/90 backdrop-blur-sm text-[#C9A96E] text-[10px] tracking-widest uppercase px-2 py-1 shadow-sm">
              Bestseller
            </span>
          )}
          {product.discount && (
            <span className="bg-[#1A1A1A] text-white text-[10px] tracking-widest uppercase px-2 py-1">
              -{product.discount}%
            </span>
          )}
        </div>

        {/* Action Overlay */}
        <div className="absolute bottom-0 left-0 w-full  transition-all duration-300 bg-white font-bold">
          {!isInCart ? (
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#1A1A1A] text-white py-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] hover:bg-[#C9A96E] transition-colors"
            >
              <ShoppingBag size={14} />
              Quick Add
            </button>
          ) : (
            <div className="w-full bg-[#C9A96E] text-white py-4 flex items-center justify-between px-6 text-[10px] uppercase tracking-[0.2em]">
              <button 
                onClick={handleDecrement}
                className="hover:scale-125 transition-transform p-1"
              >
                <Minus size={14} />
              </button>
              
              <div className="flex items-center gap-2 text-white">
                <Check size={12} />
                <span>{cartItem.quantity} in Bag</span>
              </div>
              
              <button 
                onClick={handleIncrement}
                className="hover:scale-125 transition-transform p-1"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 space-y-1">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] text-[#6B6B6B] uppercase tracking-widest mb-1">{product.brand}</p>
            <Link to={`/products/${product.id}`} className="block min-w-0">
              <h3 className="text-sm font-medium text-[#1A1A1A] hover:text-[#C9A96E] transition-colors truncate">
                {product.name}
              </h3>
            </Link>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-medium">{product.rating}</span>
            <Star size={10} className="fill-[#C9A96E] text-[#C9A96E]" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <p className="text-sm font-light text-[#1A1A1A]">₹{product.price}</p>
          {product.originalPrice && (
            <p className="text-xs text-[#6B6B6B] line-through font-light">
              ₹{product.originalPrice}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard