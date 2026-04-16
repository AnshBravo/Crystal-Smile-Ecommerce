import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUp, fadeIn, staggerContainer, scaleIn } from '../utils/animations'
import products from '../data/products.json'
import after from '../assets/images/after using crystal smile.png'
import before from '../assets/images/before.png'


const LandingPage = () => {
  const featured = products.filter(p => p.featured)
  const categories = [
    { name: 'Toothpaste', slug: 'toothpaste', description: 'Advanced formulas' },
    { name: 'Toothbrushes', slug: 'toothbrush', description: 'Sonic & manual' },
    { name: 'Whitening', slug: 'whitening', description: 'Professional grade' },
    { name: 'Mouthwash', slug: 'mouthwash', description: 'Fresh all day' },
    { name: 'Floss', slug: 'floss', description: 'Silk & water floss' },
  ]

  return (
    <div className="bg-white">

      {/* ── HERO ── */}
      <section className="relative h-[70vh] md:h-[92vh] overflow-hidden">
        <motion.img
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          src="https://images.unsplash.com/photo-1567516364473-233c4b6fcfbe?q=80&w=987&auto=format&fit=crop"
          alt="Crystal Smile hero"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/15" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs tracking-[0.8em] uppercase text-amber-50/90 mb-4"
          >
            Premium Dental Care
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-4xl md:text-6xl lg:text-8xl font-light text-white mb-6 leading-tight"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Smile Brighter,<br />Live Beautiful
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-sm text-white/90 tracking-wider mb-10 max-w-md"
          >
            Professional-grade <strong>dental care</strong> crafted for your everyday ritual
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/products"
              className="bg-white text-[#1A1A1A] text-xs tracking-widest uppercase px-8 py-4 hover:bg-[#C9A96E] hover:text-white transition-colors duration-300"
            >
              Shop Now
            </Link>
            <Link
              to="/products?category=whitening"
              className="border border-white text-white text-xs tracking-widest uppercase px-8 py-4 hover:bg-white hover:text-[#1A1A1A] transition-colors duration-300"
            >
              Whitening
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-4 md:-bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <p className="text-white/50 text-[10px] tracking-widest uppercase">Scroll</p>
          <motion.div
            className="w-px h-12 bg-amber-50/60"
            initial={{ scaleY: 0, originY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 1.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      </section>

      {/* ── STRIP ── */}
      <section className="bg-[#09000f] py-4 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ ease: 'linear', duration: 20, repeat: Infinity }}
          className="flex whitespace-nowrap items-center gap-16 px-6"
        >
          {['Clinically Tested', 'Enamel Safe', 'Cruelty Free', 'Effective',
            'Clinically Tested', 'Enamel Safe', 'Cruelty Free', 'Effective'].map((item, i) => (
            <p key={i} className="text-[10px] tracking-[0.3em] uppercase text-white/60 shrink-0">
              {item}
            </p>
          ))}
        </motion.div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          className="text-center mb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#C9A96E] mb-3">Curated For You</p>
          <h2
            className="text-4xl md:text-5xl font-light text-[#1A1A1A]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Featured Products
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {featured.map(product => (
            <motion.div key={product.id} variants={fadeUp}>
              <Link to={`/products/${product.id}`} className="group block">
                <div className="overflow-hidden bg-[#f8f8f4] aspect-square mb-4 rounded">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <div className="space-y-1">
                  {product.bestseller && (
                    <p className="text-[10px] tracking-widest uppercase text-[#C9A96E]">Bestseller</p>
                  )}
                  
                  <h3 className="text-sm font-medium text-[#1A1A1A] group-hover:text-[#C9A96E] transition-colors">
                    {product.name}
                  </h3>
            
                 
                  <p className="text-xs text-[#6B6B6B]">{product.brand}</p>
                  <div className="flex items-center gap-2 pt-1">
                    <p className="text-sm font-medium text-[#1A1A1A]">₹{product.price}</p>
                    {product.originalPrice && (
                      <p className="text-xs text-[#6B6B6B] line-through">₹{product.originalPrice}</p>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link
            to="/products"
            className="text-xs tracking-widest uppercase border-b border-[#1A1A1A] pb-1 hover:text-[#C9A96E] hover:border-[#C9A96E] transition-colors"
          >
            View All Products
          </Link>
        </motion.div>
      </section>

      {/* ── SHOP BY CATEGORY ── */}
      <section className="bg-[#FAFAF8] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="text-xs tracking-[0.5em] uppercase text-[#C9A96E] mb-3">Explore</p>
            <h2
              className="text-4xl md:text-5xl font-light text-[#1A1A1A]"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Shop By Category
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {categories.map(cat => (
              <motion.div key={cat.slug} variants={scaleIn}>
                <Link
                  to={`/products?category=${cat.slug}`}
                  className="group flex flex-col items-center text-center p-8 bg-amber-50/10 border border-[#E8E8E4] hover:border-[#C9A96E] transition-colors duration-300"
                >
                  <motion.div
                    className="w-12 h-12 rounded-full bg-[#FAFAF8] border border-[#E8E8E4] group-hover:border-[#C9A96E] group-hover:bg-[#C9A96E]/10 transition-colors duration-300 mb-4 flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-lg">
                      {cat.slug === 'toothpaste' ? '🦷' :
                       cat.slug === 'toothbrush' ? '🪥' :
                       cat.slug === 'whitening' ? '✨' :
                       cat.slug === 'mouthwash' ? '💧' : '🧵'}
                    </span>
                  </motion.div>
                  <h3 className="text-xs tracking-widest uppercase text-[#1A1A1A] group-hover:text-[#C9A96E] transition-colors mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-[#6B6B6B]">{cat.description}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── BEFORE & AFTER ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-[#C9A96E] mb-4">Results That Speak</p>
            <h2
              className="text-4xl md:text-5xl font-light text-[#1A1A1A] mb-6 leading-tight"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              See The<br />Difference
            </h2>
            <p className="text-sm text-[#6B6B6B] leading-relaxed mb-8">
              Our professional-grade whitening system delivers visible results in as little as 7 days.
              Formulated by dental experts, safe for daily use.
            </p>
            <motion.div
              className="grid grid-cols-3 gap-6 mb-10"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { stat: '7', label: 'Days to results' },
                { stat: '8x', label: 'Whiter smile' },
                { stat: '98%', label: 'Satisfaction rate' },
              ].map(item => (
                <motion.div key={item.label} variants={fadeUp}>
                  <p
                    className="text-3xl font-light text-[#C9A96E] mb-1"
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {item.stat}
                  </p>
                  <p className="text-[11px] text-[#6B6B6B] tracking-wide uppercase">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>
            <Link
              to="/products?category=whitening"
              className="bg-[#1A1A1A] text-white text-xs tracking-widest uppercase px-8 py-4 hover:bg-[#C9A96E] transition-colors duration-300"
            >
              Shop Whitening
            </Link>
          </motion.div>

          <motion.div
            className="relative grid grid-cols-1 sm:grid-cols-2 gap-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeUp} className="aspect-3/4 bg-[#FAFAF8] overflow-hidden relative">
              <img
                src={before}
                alt="Before"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1">
                <p className="text-[10px] tracking-widest uppercase text-[#6B6B6B]">Before</p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="aspect-3/4 bg-[#FAFAF8] overflow-hidden relative">
              <img
                src={after}
                alt="After"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 bg-[#C9A96E] px-3 py-1">
                <p className="text-[10px] tracking-widest uppercase text-white">After</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-[#1A1A1A] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-[#C9A96E] mb-3">Simple Routine</p>
            <h2
              className="text-4xl md:text-5xl font-light text-white"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              How It Works
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {[
              { step: '01', title: 'Choose Your Kit', desc: 'Select from our range of professional dental care products tailored to your needs.' },
              { step: '02', title: 'Build Your Routine', desc: 'Follow our expert-designed 2-minute morning and evening dental ritual.' },
              { step: '03', title: 'See The Results', desc: 'Notice a visibly brighter, healthier smile within the first week of use.' },
            ].map(item => (
              <motion.div key={item.step} variants={fadeUp} className="text-center">
                <p
                  className="text-6xl font-light text-[#C9A96E]/30 mb-4"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {item.step}
                </p>
                <h3 className="text-sm tracking-widest uppercase text-white mb-3">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          className="text-center mb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#C9A96E] mb-3">Real People</p>
          <h2
            className="text-4xl md:text-5xl font-light text-[#1A1A1A]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            What They Say
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {[
            { name: 'Priya S.', location: 'Mumbai', rating: 5, text: 'The whitening strips changed my confidence completely. Results in just 5 days, absolutely incredible.' },
            { name: 'Arjun M.', location: 'Delhi', rating: 5, text: 'Finally a dental brand that feels premium. The packaging, the quality — everything is just perfect.' },
            { name: 'Sneha R.', location: 'Bangalore', rating: 5, text: 'I have tried every whitening product out there. Crystal Smile is genuinely the best by far.' },
          ].map(review => (
            <motion.div
              key={review.name}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="border border-[#E8E8E4] p-8"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-[#C9A96E] text-xs">★</span>
                ))}
              </div>
              <p className="text-sm text-[#6B6B6B] leading-relaxed mb-6 italic">
                "{review.text}"
              </p>
              <div>
                <p className="text-xs font-medium text-[#1A1A1A] tracking-wider uppercase">{review.name}</p>
                <p className="text-[11px] text-[#6B6B6B]">{review.location}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── NEWSLETTER ── */}
      <motion.section
        className="bg-[#FAFAF8] border-t border-[#E8E8E4] py-24"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-xl mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[#C9A96E] mb-3">Stay Connected</p>
          <h2
            className="text-4xl font-light text-[#1A1A1A] mb-4"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Join The Club
          </h2>
          <p className="text-sm text-[#6B6B6B] mb-8">
            Get 10% off your first order. Early access to new launches and exclusive offers.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 border border-[#E8E8E4] border-r-0 px-4 py-3 text-sm outline-none focus:border-[#C9A96E] transition-colors bg-white placeholder:text-[#6B6B6B]"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#1A1A1A] text-white text-xs tracking-widest uppercase px-6 py-3 hover:bg-[#C9A96E] transition-colors duration-300 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </motion.section>

    </div>
  )
}

export default LandingPage