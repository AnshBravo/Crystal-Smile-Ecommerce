import { useLocation, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { fadeUp, staggerContainer } from '../utils/animations'

const OrderConfirmedPage = () => {
  const { state } = useLocation()
  const navigate = useNavigate()

  // if someone navigates here directly without placing an order, redirect home
  useEffect(() => {
    if(!state?.orderNumber) {
      navigate('/')
    }
  }, [state, navigate])

  if(!state?.orderNumber) return null

  const { orderNumber, delivery, payment, items, total } = state

  return (
    <div className="min-h-screen bg-[#FAFAF8] py-24 px-6">
      <div className="max-w-2xl mx-auto">

        {/* Success icon + heading */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center mb-12"
        >
          <motion.div
            variants={fadeUp}
            className="w-16 h-16 rounded-full bg-[#C9A96E]/10 border border-[#C9A96E]/30 flex items-center justify-center mx-auto mb-6"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className="text-2xl"
            >
              ✓
            </motion.span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="text-xs tracking-[0.3em] uppercase text-[#C9A96E] mb-3"
          >
            Order Placed Successfully
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-4xl md:text-5xl font-light text-[#1A1A1A] mb-4"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Thank You
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-sm text-[#6B6B6B]"
          >
            Your order has been confirmed. We'll send updates to{' '}
            <span className="text-[#1A1A1A]">{delivery.email}</span>
          </motion.p>
        </motion.div>

        {/* Order number */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-[#1A1A1A] text-white text-center py-5 mb-8"
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/50 mb-1">Order Number</p>
          <p
            className="text-2xl font-light tracking-widest"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            {orderNumber}
          </p>
        </motion.div>

        {/* Order details */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="bg-white border border-[#E8E8E4] p-8 mb-8 space-y-8"
        >

          {/* Items */}
          <motion.div variants={fadeUp}>
            <p className="text-[10px] tracking-widest uppercase text-[#C9A96E] mb-4">
              Items Ordered
            </p>
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#FAFAF8] overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-[#1A1A1A]">{item.name}</p>
                    <p className="text-[11px] text-[#6B6B6B]">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-xs text-[#1A1A1A]">₹{item.price * item.quantity}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="h-px bg-[#E8E8E4]" />

          {/* Total */}
          <motion.div variants={fadeUp} className="flex justify-between items-center">
            <p className="text-xs tracking-widest uppercase text-[#1A1A1A]">Total Paid</p>
            <p
              className="text-2xl font-light text-[#1A1A1A]"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              ₹{total}
            </p>
          </motion.div>

          <div className="h-px bg-[#E8E8E4]" />

          {/* Delivery */}
          <motion.div variants={fadeUp}>
            <p className="text-[10px] tracking-widest uppercase text-[#C9A96E] mb-3">
              Delivering To
            </p>
            <p className="text-sm font-medium text-[#1A1A1A]">{delivery.name}</p>
            <p className="text-xs text-[#6B6B6B] mt-1">{delivery.address}</p>
            <p className="text-xs text-[#6B6B6B]">
              {delivery.city}, {delivery.state} — {delivery.pincode}
            </p>
            <p className="text-xs text-[#6B6B6B]">{delivery.phone}</p>
          </motion.div>

          <div className="h-px bg-[#E8E8E4]" />

          {/* Payment */}
          <motion.div variants={fadeUp}>
            <p className="text-[10px] tracking-widests uppercase text-[#C9A96E] mb-3">
              Payment Method
            </p>
            <p className="text-sm text-[#1A1A1A]">
              {payment.method === 'cod' && 'Cash on Delivery'}
              {payment.method === 'upi' && 'UPI Payment'}
              {payment.method === 'card' && 'Credit / Debit Card'}
            </p>
          </motion.div>

        </motion.div>

        {/* Estimated delivery */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-[#C9A96E]/5 border border-[#C9A96E]/20 p-5 text-center mb-10"
        >
          <p className="text-[10px] tracking-widest uppercase text-[#C9A96E] mb-1">
            Estimated Delivery
          </p>
          <p className="text-sm text-[#1A1A1A]">
            {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.div variants={fadeUp} className="flex-1">
            <Link
              to="/products"
              className="w-full bg-[#1A1A1A] text-white text-xs tracking-widest uppercase py-4 hover:bg-[#C9A96E] transition-colors duration-300 flex items-center justify-center"
            >
              Continue Shopping
            </Link>
          </motion.div>
          <motion.div variants={fadeUp} className="flex-1">
            <Link
              to="/profile"
              className="w-full border border-[#1A1A1A] text-[#1A1A1A] text-xs tracking-widest uppercase py-4 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors duration-300 flex items-center justify-center"
            >
              View My Orders
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </div>
  )
}

export default OrderConfirmedPage