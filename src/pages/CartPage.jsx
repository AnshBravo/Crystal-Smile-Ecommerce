import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Car } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import CartItem from '../components/CartItem'
import { useNavigate } from 'react-router-dom'

const CartPage = () => {
  const { cart, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()


  if (cart.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="pt-40 pb-24 text-center"
      >
        <div className="flex justify-center mb-6 text-[#E8E8E4]">
          <ShoppingBag size={80} strokeWidth={1} />
        </div>
        <h2 className="text-3xl font-light mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Your bag is empty
        </h2>
        <Link 
          to="/products" 
          className="inline-block w-full sm:w-auto bg-[#1A1A1A] text-white py-4 px-10 text-xs uppercase tracking-[0.2em] hover:bg-[#C9A96E] transition-all"
        >
          Explore Collection
        </Link>
      </motion.div>
    )
  }

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-light mb-12 text-[#1A1A1A]" 
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Your Ritual Bag
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* List of Items */}
          <div className="lg:col-span-3">
            <div className="space-y-8 px-10">
              <AnimatePresence mode='popLayout'>
                {cart.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </AnimatePresence>
              
            </div>
            
          </div>
          {/* Clear Button */}
          <div className='flex justify-center'>
            <button onClick={clearCart} className='w-full sm:w-auto cursor-pointer border px-4 py-3 hover:text-white hover:bg-red-500 transition-colors '>
                Clear Bag
              </button>
          </div>

          {/* Order Summary Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3 col-span-1 "
          >
            <div className="bg-[#F9F9F7] p-8 sticky top-32 border border-[#E8E8E4]/50">
              <h2 className="text-xl font-light mb-6 uppercase tracking-widest text-[#1A1A1A]">Summary</h2>
              
              <div className="space-y-4 mb-8">
                
                    <AnimatePresence>
                    {cart.map((item) => (
                      <motion.div 
                        key={`summary-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex justify-between text-[11px] tracking-wide"
                      >
                        <span className="text-[#6B6B6B] truncate max-w-45">
                          {item.name} <span className="text-[#C9A96E] ml-1">x{item.quantity}</span>
                        </span>
                        <span className="text-[#1A1A1A]">₹{item.price * item.quantity}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                    
                
                <div className="flex justify-between text-sm">
                  <span className="text-[#6B6B6B]">Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#6B6B6B]">Shipping</span>
                  <span className="text-[#C9A96E] uppercase text-[9px] tracking-[0.2em] font-bold">Free</span>
                </div>
                <div className="pt-4 border-t border-[#E8E8E4] flex justify-between font-medium text-lg">
                  <span>Total</span>
                  <span>₹{cartTotal}</span>
                </div>
              </div>

              <motion.button 
                whileHover={{ backgroundColor: '#C9A96E' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/checkout')}
                className="w-full bg-[#1A1A1A] text-white py-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] transition-colors"
              >
                Checkout Now
                <ArrowRight size={14} />
              </motion.button>

            </div>
          </motion.div>

        </div>
      </div>
    </div>
  )
}

export default CartPage