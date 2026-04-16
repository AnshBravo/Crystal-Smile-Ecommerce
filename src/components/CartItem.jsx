import { motion } from 'framer-motion'
import { Trash2, Plus, Minus } from 'lucide-react'
import { useCart } from '../hooks/useCart'

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col sm:flex-row gap-6 pb-8 border-b border-[#E8E8E4]"
    >
      {/* Image */}
      <div className="w-24 h-32 bg-[#F9F9F7] shrink-0 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-medium text-[#1A1A1A] mb-1">{item.name}</h3>
            <p className="text-[10px] text-[#6B6B6B] uppercase tracking-widest">{item.brand}</p>
          </div>
          <p className="text-sm font-light">₹{item.price * item.quantity}</p>
        </div>

        <div className="flex justify-between items-end mt-4">
          {/* Quantity Controls */}
          <div className="flex items-center border border-[#E8E8E4]">
            <button 
              onClick={() => updateQuantity(item.id, -1)}
              className="p-2 hover:bg-[#F9F9F7] active:scale-90 transition-all"
            >
              <Minus size={12} />
            </button>
            <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
            <button 
              onClick={() => updateQuantity(item.id, 1)}
              className="p-2 hover:bg-[#F9F9F7] active:scale-90 transition-all"
            >
              <Plus size={12} />
            </button>
          </div>

          <button 
            onClick={() => removeFromCart(item.id)}
            className="text-[#6B6B6B] hover:text-red-500 transition-colors flex items-center gap-1 text-[10px] uppercase tracking-widest"
          >
            <Trash2 size={14} />
            Remove
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default CartItem