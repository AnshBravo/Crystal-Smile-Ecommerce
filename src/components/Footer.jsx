import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUp } from '../utils/animations'
import { SiInstagram, SiTiktok, SiPinterest, SiYoutube } from 'react-icons/si'
import logo from '../assets/logo/crystal smile logo.png'

const socials = [
  { social: 'Instagram', link: 'https://instagram.com', icon: SiInstagram },
  { social: 'Pinterest', link: 'https://pinterest.com', icon: SiPinterest },
  { social: 'TikTok', link: 'https://tiktok.com', icon: SiTiktok },
  { social: 'YouTube', link: 'https://youtube.com', icon: SiYoutube },
]

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    shop: [
      { name: 'All Products', path: '/products' },
      { name: 'Whitening Kits', path: '/products?category=whitening' },
      { name: 'Oral Care', path: '/products?category=toothpaste' },
      { name: 'Gift Cards', path: '/gift-cards' },
    ],
    support: [
      { name: 'Track Order', path: '/track' },
      { name: 'Shipping Policy', path: '/shipping' },
      { name: 'Returns & Exchanges', path: '/returns' },
      { name: 'FAQs', path: '/faqs' },
    ],
    company: [
      { name: 'Our Story', path: '/about' },
      { name: 'Sustainability', path: '/eco' },
      { name: 'Affiliates', path: '/affiliates' },
      { name: 'Contact Us', path: '/contact' },
    ]
  }

  return (
    <footer className="bg-white border-t border-[#E8E8E4] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="text-2xl tracking-wider md:tracking-[0.3em] uppercase font-light text-[#1A1A1A]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                      Crystal <img src={logo} alt="shiny shards" className="w-15 h-15 object-contain inline-block -ml-5"/>Smile
                    </Link>
            <p className="text-sm text-[#6B6B6B] leading-relaxed max-w-sm mb-8">
              Elevating your daily dental ritual with professional-grade formulas 
              and sustainable design. Created by experts for a brighter, more 
              confident you.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-6">
              {socials.map((item) => (
                <a 
                  key={item.social} 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#1A1A1A] hover:text-[#C9A96E] transition-all duration-300 hover:-translate-y-1"
                  aria-label={item.social}
                >
                  <item.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest text-[#1A1A1A] mb-6">Shop</h4>
            <ul className="space-y-4">
              {footerLinks.shop.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-[#6B6B6B] hover:text-[#C9A96E] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest text-[#1A1A1A] mb-6">Support</h4>
            <ul className="space-y-4">
              {footerLinks.support.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-[#6B6B6B] hover:text-[#C9A96E] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest text-[#1A1A1A] mb-6">Company</h4>
            <ul className="space-y-4">
              {footerLinks.company.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-[#6B6B6B] hover:text-[#C9A96E] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#E8E8E4] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-[#6B6B6B] tracking-wide uppercase">
            © {currentYear} Crystal Smile. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <Link to="/privacy" className="text-[11px] text-[#6B6B6B] hover:text-[#1A1A1A] tracking-wide uppercase">Privacy Policy</Link>
            <Link to="/terms" className="text-[11px] text-[#6B6B6B] hover:text-[#1A1A1A] tracking-wide uppercase">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer