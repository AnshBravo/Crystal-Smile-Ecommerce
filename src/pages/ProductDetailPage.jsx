import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Minus, Star, ShieldCheck, Truck, RefreshCw, ShoppingBag } from 'lucide-react'
import products from '../data/products.json'
import { useCart } from '../hooks/useCart'
import { useToast } from '../hooks/useToast'

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

const imageScale = {
  hidden: { scale: 1.1, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1, 
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } 
  }
}

const ProductDetailPage = () => {
  const { id } = useParams()
  const { cart, addToCart } = useCart()
  const { showToast } = useToast()
  const [quantity, setQuantity] = useState(1)

  const product = useMemo(() => products.find(p => p.id === id), [id])
  const cartItem = cart.find(item => item.id === product?.id)

  if (!product) return <div className="pt-40 text-center">Product not found.</div>

  const handleAddToCart = () => {
    for(let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    showToast(`${quantity} x ${product.name} added to ritual`, 'success')
    setQuantity(1)
  }

  return (
    <div className="pt-32 pb-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumbs - Subtle Fade */}
        <motion.nav 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-12 text-[10px] uppercase tracking-widest text-[#6B6B6B]"
        >
          <Link to="/" className="hover:text-[#1A1A1A] transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-[#1A1A1A] transition-colors">Collection</Link>
          <span className="mx-2">/</span>
          <span className="text-[#1A1A1A] font-medium">{product.name}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left: Image with Zoom-out entrance */}
          <div className="aspect-[4/5] bg-[#F9F9F7] overflow-hidden rounded-sm">
            <motion.img 
              variants={imageScale}
              initial="hidden"
              animate="visible"
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover" 
            />
          </div>

          {/* Right: Content Stagger */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            <motion.p variants={fadeInUp} className="text-xs uppercase tracking-[0.3em] text-[#C9A96E] mb-4 font-medium">
              Professional Care
            </motion.p>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl text-[#1A1A1A] mb-4" 
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              {product.name}
            </motion.h1>
            
            <motion.div variants={fadeInUp}>
              {cartItem && (
                <div className="mb-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#C9A96E] font-bold bg-[#C9A96E]/5 px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#C9A96E] animate-pulse" />
                  In your bag ({cartItem.quantity})
                </div>
              )}
            </motion.div>

            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-8">
              <div className="flex text-[#C9A96E]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < Math.floor(product.rating) ? "fill-current" : ""} />
                ))}
              </div>
              <span className="text-xs text-[#6B6B6B] tracking-widest uppercase">{product.rating} Rating</span>
            </motion.div>

            <motion.p variants={fadeInUp} className="text-2xl font-light text-[#1A1A1A] mb-8">
              ₹{product.price}
            </motion.p>

            <motion.p variants={fadeInUp} className="text-[#6B6B6B] leading-relaxed mb-10 text-sm max-w-md">
              {product.description}
            </motion.p>

            {/* Action Area with Hover Scales */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-12">
              <div className="flex items-center border border-[#E8E8E4] w-fit">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-4 hover:bg-[#F9F9F7] active:scale-90 transition-all"
                >
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-4 hover:bg-[#F9F9F7] active:scale-90 transition-all"
                >
                  <Plus size={14} />
                </button>
              </div>
              
              <motion.button 
                whileHover={{ backgroundColor: '#C9A96E' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 bg-[#1A1A1A] text-white py-4 px-8 text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-3"
              >
                <ShoppingBag size={16} />
                {cartItem ? 'In Bag' : 'Add to Bag'}
              </motion.button>
            </motion.div>

            {/* Benefits Stagger */}
            <motion.div 
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-[#E8E8E4]"
            >
              <Benefit variants={fadeInUp} icon={<ShieldCheck size={20}/>} text="Vegan & Cruelty Free" />
              <Benefit variants={fadeInUp} icon={<Truck size={20}/>} text="Free Shipping" />
              <Benefit variants={fadeInUp} icon={<RefreshCw size={20}/>} text="30-Day Returns" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

const Benefit = ({ icon, text, variants }) => (
  <motion.div variants={variants} className="flex flex-col items-center text-center gap-2">
    <div className="text-[#C9A96E]">{icon}</div>
    <span className="text-[10px] uppercase tracking-tighter text-[#1A1A1A]">{text}</span>
  </motion.div>
)

export default ProductDetailPage