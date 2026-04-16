import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../hooks/useCart'
import { useAuth } from '../context/AuthContext'
import { fadeUp, staggerContainer } from '../utils/animations'

const steps = ['Delivery', 'Payment', 'Review']

const CheckoutPage = () => {
  const { cart: items, cartTotal: total, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)

  const [delivery, setDelivery] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    state: '',
  })

  const [payment, setPayment] = useState({
    method: 'cod',
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
  })

  const [errors, setErrors] = useState({})

  const validateDelivery = () => {
    const newErrors = {}
    if(!delivery.name) newErrors.name = 'Name is required'
    if(!delivery.email) newErrors.email = 'Email is required'
    if(!delivery.phone || delivery.phone.length < 10) newErrors.phone = 'Enter a valid phone number'
    if(!delivery.address) newErrors.address = 'Address is required'
    if(!delivery.city) newErrors.city = 'City is required'
    if(!delivery.pincode || delivery.pincode.length < 6) newErrors.pincode = 'Enter a valid pincode'
    if(!delivery.state) newErrors.state = 'State is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePayment = () => {
    const newErrors = {}
    if(payment.method === 'upi' && !payment.upiId.includes('@')) {
      newErrors.upiId = 'Enter a valid UPI ID'
    }
    if(payment.method === 'card') {
      if(payment.cardNumber.replace(/\s/g, '').length < 16) newErrors.cardNumber = 'Enter a valid card number'
      if(!payment.cardExpiry) newErrors.cardExpiry = 'Expiry is required'
      if(payment.cardCvv.length < 3) newErrors.cardCvv = 'Enter a valid CVV'
      if(!payment.cardName) newErrors.cardName = 'Name on card is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if(currentStep === 0 && !validateDelivery()) return
    if(currentStep === 1 && !validatePayment()) return
    setErrors({})
    setCurrentStep(prev => prev + 1)
  }

  const handleBack = () => {
    setErrors({})
    setCurrentStep(prev => prev - 1)
  }

  const handlePlaceOrder = async () => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    clearCart()
    navigate('/order-confirmed', {
      state: {
        orderNumber: `ORD-${Math.floor(Math.random() * 90000) + 10000}`,
        delivery,
        payment: { method: payment.method },
        items,
        total,
      }
    })
  }

  const formatCard = (value) => {
    return value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19)
  }

  const formatExpiry = (value) => {
    return value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5)
  }

  const inputClass = (field) =>
    `w-full border-b pb-2 text-sm outline-none transition-colors bg-transparent placeholder:text-[#6B6B6B]/50 ${
      errors[field] ? 'border-red-400' : 'border-[#E8E8E4] focus:border-[#C9A96E]'
    }`

  return (
    <div className="min-h-screen bg-[#FAFAF8] py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Page Title */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#C9A96E] mb-2">Almost There</p>
          <h1
            className="text-4xl font-light text-[#1A1A1A]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Checkout
          </h1>
        </motion.div>

        {/* Step Indicator */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center gap-0 mb-12"
        >
          {steps.map((step, index) => (
            <div key={step} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors duration-300 ${
                  index < currentStep
                    ? 'bg-[#C9A96E] text-white'
                    : index === currentStep
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-[#E8E8E4] text-[#6B6B6B]'
                }`}>
                  {index < currentStep ? '✓' : index + 1}
                </div>
                <p className={`hidden sm:block text-[10px] tracking-widest uppercase mt-2 ${
                  index === currentStep ? 'text-[#1A1A1A]' : 'text-[#6B6B6B]'
                }`}>
                  {step}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-16 sm:w-24 h-px mx-2 mb-5 transition-colors duration-300 ${
                  index < currentStep ? 'bg-[#C9A96E]' : 'bg-[#E8E8E4]'
                }`} />
              )}
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── FORM AREA ── */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">

              {/* ── STEP 1 — DELIVERY ── */}
              {currentStep === 0 && (
                <motion.div
                  key="delivery"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white border border-[#E8E8E4] p-8"
                >
                  <h2 className="text-xs tracking-widest uppercase text-[#1A1A1A] mb-8">
                    Delivery Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { field: 'name', label: 'Full Name', placeholder: 'Your full name', col: 2 },
                      { field: 'email', label: 'Email Address', placeholder: 'you@example.com', type: 'email' },
                      { field: 'phone', label: 'Phone Number', placeholder: '10-digit mobile number', type: 'tel' },
                      { field: 'address', label: 'Street Address', placeholder: 'House no, street, area', col: 2 },
                      { field: 'city', label: 'City', placeholder: 'Your city' },
                      { field: 'pincode', label: 'Pincode', placeholder: '6-digit pincode' },
                      { field: 'state', label: 'State', placeholder: 'Your state', col: 2 },
                    ].map(({ field, label, placeholder, type = 'text', col }) => (
                      <motion.div
                        key={field}
                        variants={fadeUp}
                        className={col === 2 ? 'md:col-span-2' : ''}
                      >
                        <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-2">
                          {label}
                        </label>
                        <input
                          type={type}
                          placeholder={placeholder}
                          value={delivery[field]}
                          onChange={(e) => setDelivery({ ...delivery, [field]: e.target.value })}
                          className={inputClass(field)}
                        />
                        {errors[field] && (
                          <p className="text-[10px] text-red-400 mt-1">{errors[field]}</p>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* ── STEP 2 — PAYMENT ── */}
              {currentStep === 1 && (
                <motion.div
                  key="payment"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white border border-[#E8E8E4] p-8"
                >
                  <h2 className="text-xs tracking-widest uppercase text-[#1A1A1A] mb-8">
                    Payment Method
                  </h2>

                  {/* Method selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                    {[
                      { value: 'cod', label: 'Cash on Delivery' },
                      { value: 'upi', label: 'UPI' },
                      { value: 'card', label: 'Card' },
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => { setPayment({ ...payment, method: option.value }); setErrors({}) }}
                        className={`py-3 px-4 border text-xs tracking-widest uppercase transition-colors duration-200 ${
                          payment.method === option.value
                            ? 'border-[#C9A96E] text-[#C9A96E] bg-[#C9A96E]/5'
                            : 'border-[#E8E8E4] text-[#6B6B6B] hover:border-[#1A1A1A]'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">

                    {/* COD */}
                    {payment.method === 'cod' && (
                      <motion.div
                        key="cod"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="bg-[#FAFAF8] border border-[#E8E8E4] p-6 text-center"
                      >
                        <p className="text-2xl mb-3">💵</p>
                        <p className="text-sm text-[#1A1A1A] font-medium mb-1">Pay on Delivery</p>
                        <p className="text-xs text-[#6B6B6B]">
                          Pay with cash when your order arrives. No extra charges.
                        </p>
                      </motion.div>
                    )}

                    {/* UPI */}
                    {payment.method === 'upi' && (
                      <motion.div
                        key="upi"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-2">
                          UPI ID
                        </label>
                        <input
                          type="text"
                          placeholder="yourname@upi"
                          value={payment.upiId}
                          onChange={(e) => setPayment({ ...payment, upiId: e.target.value })}
                          className={inputClass('upiId')}
                        />
                        {errors.upiId && (
                          <p className="text-[10px] text-red-400 mt-1">{errors.upiId}</p>
                        )}
                        <p className="text-[10px] text-[#6B6B6B] mt-3">
                          Supports GPay, PhonePe, Paytm, and all UPI apps
                        </p>
                      </motion.div>
                    )}

                    {/* Card */}
                    {payment.method === 'card' && (
                      <motion.div
                        key="card"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-2">
                            Card Number
                          </label>
                          <input
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            value={payment.cardNumber}
                            onChange={(e) => setPayment({ ...payment, cardNumber: formatCard(e.target.value) })}
                            className={inputClass('cardNumber')}
                            maxLength={19}
                          />
                          {errors.cardNumber && <p className="text-[10px] text-red-400 mt-1">{errors.cardNumber}</p>}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-2">
                              Expiry
                            </label>
                            <input
                              type="text"
                              placeholder="MM/YY"
                              value={payment.cardExpiry}
                              onChange={(e) => setPayment({ ...payment, cardExpiry: formatExpiry(e.target.value) })}
                              className={inputClass('cardExpiry')}
                              maxLength={5}
                            />
                            {errors.cardExpiry && <p className="text-[10px] text-red-400 mt-1">{errors.cardExpiry}</p>}
                          </div>
                          <div>
                            <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-2">
                              CVV
                            </label>
                            <input
                              type="password"
                              placeholder="•••"
                              value={payment.cardCvv}
                              onChange={(e) => setPayment({ ...payment, cardCvv: e.target.value.slice(0, 3) })}
                              className={inputClass('cardCvv')}
                              maxLength={3}
                            />
                            {errors.cardCvv && <p className="text-[10px] text-red-400 mt-1">{errors.cardCvv}</p>}
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-2">
                            Name on Card
                          </label>
                          <input
                            type="text"
                            placeholder="As printed on card"
                            value={payment.cardName}
                            onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                            className={inputClass('cardName')}
                          />
                          {errors.cardName && <p className="text-[10px] text-red-400 mt-1">{errors.cardName}</p>}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* ── STEP 3 — REVIEW ── */}
              {currentStep === 2 && (
                <motion.div
                  key="review"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0 }}
                  className="bg-white border border-[#E8E8E4] p-8 space-y-8"
                >
                  <h2 className="text-xs tracking-widest uppercase text-[#1A1A1A]">
                    Review Your Order
                  </h2>

                  {/* Delivery summary */}
                  <motion.div variants={fadeUp}>
                    <p className="text-[10px] tracking-widest uppercase text-[#C9A96E] mb-3">
                      Delivering To
                    </p>
                    <p className="text-sm text-[#1A1A1A] font-medium">{delivery.name}</p>
                    <p className="text-xs text-[#6B6B6B] mt-1">{delivery.address}</p>
                    <p className="text-xs text-[#6B6B6B]">{delivery.city}, {delivery.state} — {delivery.pincode}</p>
                    <p className="text-xs text-[#6B6B6B]">{delivery.phone}</p>
                  </motion.div>

                  <div className="h-px bg-[#E8E8E4]" />

                  {/* Payment summary */}
                  <motion.div variants={fadeUp}>
                    <p className="text-[10px] tracking-widest uppercase text-[#C9A96E] mb-3">
                      Payment
                    </p>
                    <p className="text-sm text-[#1A1A1A]">
                      {payment.method === 'cod' && 'Cash on Delivery'}
                      {payment.method === 'upi' && `UPI — ${payment.upiId}`}
                      {payment.method === 'card' && `Card ending in ${payment.cardNumber.slice(-4)}`}
                    </p>
                  </motion.div>

                  <div className="h-px bg-[#E8E8E4]" />

                  {/* Items summary */}
                  <motion.div variants={fadeUp}>
                    <p className="text-[10px] tracking-widest uppercase text-[#C9A96E] mb-4">
                      Items ({items.length})
                    </p>
                    <div className="space-y-4">
                      {items.map(item => (
                        <div key={item.id} className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-[#FAFAF8] overflow-hidden shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-medium text-[#1A1A1A]">{item.name}</p>
                            <p className="text-[11px] text-[#6B6B6B]">Qty: {item.quantity}</p>
                          </div>
                          <p className="text-xs font-medium text-[#1A1A1A]">
                            ₹{item.price * item.quantity}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex justify-between mt-6">
              {currentStep > 0 && (
                <button
                  onClick={handleBack}
                  className="text-xs tracking-widest uppercase text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors border-b border-[#6B6B6B] hover:border-[#1A1A1A] pb-0.5"
                >
                  ← Back
                </button>
              )}
              <div className="ml-auto">
                {currentStep < 2 ? (
                  <button
                    onClick={handleNext}
                    className="w-full sm:w-auto bg-[#1A1A1A] text-white text-xs tracking-widest uppercase px-10 py-4 hover:bg-[#C9A96E] transition-colors duration-300"
                  >
                    Continue →
                  </button>
                ) : (
                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="w-full sm:w-auto bg-[#C9A96E] text-white text-xs tracking-widest uppercase px-10 py-4 hover:bg-[#1A1A1A] transition-colors duration-300 disabled:opacity-50"
                  >
                    {loading ? 'Placing Order...' : 'Place Order'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ── ORDER SUMMARY SIDEBAR ── */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="lg:col-span-1"
          >
            <div className="bg-white border border-[#E8E8E4] p-6 sticky top-32">
              <h2 className="text-xs tracking-widest uppercase text-[#1A1A1A] mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <div className="w-12 h-12 bg-[#FAFAF8] overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#1A1A1A] truncate">{item.name}</p>
                      <p className="text-[10px] text-[#6B6B6B]">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-xs text-[#1A1A1A] shrink-0">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="h-px bg-[#E8E8E4] mb-4" />

              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <p className="text-xs text-[#6B6B6B]">Subtotal</p>
                  <p className="text-xs text-[#1A1A1A]">₹{total}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-xs text-[#6B6B6B]">Delivery</p>
                  <p className="text-xs text-green-600">Free</p>
                </div>
              </div>

              <div className="h-px bg-[#E8E8E4] mb-4" />

              <div className="flex justify-between">
                <p className="text-xs tracking-widest uppercase text-[#1A1A1A]">Total</p>
                <p
                  className="text-lg font-light text-[#1A1A1A]"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  ₹{total}
                </p>
              </div>

              <p className="text-[10px] text-[#6B6B6B] mt-4 text-center">
                Free delivery on all orders · No hidden charges
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage