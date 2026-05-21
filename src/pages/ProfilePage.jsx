import { motion } from 'framer-motion'
import { User, Package, Heart, MapPin, Settings, LogOut, ChevronRight } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const ProfilePage = () => {
  const { user, logout } = useAuth()
  const { clearCart } = useCart()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    clearCart()
    navigate('/login')
  }

  const profileData = {
    name: user?.displayName || 'Crystal Smile Member',
    email: user?.email || 'member@crystalsmile.com',
    memberSince: user?.metadata?.creationTime
      ? new Date(user.metadata.creationTime).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      : 'May 2026',
    recentOrder: {
      id: 'ORD-9921',
      date: 'Oct 12, 2025',
      status: 'Delivered'
    }
  }

  const menuItems = [
    { icon: <Package size={18} />, label: 'My Orders', desc: 'Track, return, or buy again' },
    { icon: <Heart size={18} />, label: 'Wishlist', desc: 'Your saved dental essentials' },
    { icon: <MapPin size={18} />, label: 'Addresses', desc: 'Manage your delivery locations' },
    { icon: <Settings size={18} />, label: 'Account Settings', desc: 'Update password and profile' },
  ]

  return (
    <div className="pt-32 pb-24 bg-[#F9F9F7] min-h-screen">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header / Identity Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-sm border border-[#E8E8E4] flex flex-col md:flex-row items-center gap-8 mb-8"
        >
          <div className="w-24 h-24 bg-[#F1F1EF] rounded-full flex items-center justify-center text-[#C9A96E] shrink-0">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              <User size={40} strokeWidth={1} />
            )}
          </div>
          
          <div className="text-center md:text-left flex-1">
            <h1
              className="text-3xl font-light text-[#1A1A1A] mb-1"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Welcome, {profileData.name}
            </h1>
            <p className="text-sm text-[#6B6B6B] mb-4">{profileData.email}</p>
            <span className="text-[10px] uppercase tracking-widest bg-[#F1F1EF] px-3 py-1 rounded-full">
              Member Since {profileData.memberSince}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-red-500 hover:opacity-70 transition-opacity"
          >
            <LogOut size={16} />
            Logout
          </button>
        </motion.div>

        {/* Dashboard Grid View */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Navigation Panel */}
          <div className="md:col-span-2 space-y-4">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="w-full bg-white p-6 rounded-sm border border-[#E8E8E4] flex items-center justify-between group hover:border-[#C9A96E] transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4 text-left">
                  <div className="text-[#C9A96E] group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#1A1A1A]">{item.label}</h3>
                    <p className="text-[11px] text-[#6B6B6B]">{item.desc}</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-[#E8E8E4] group-hover:text-[#C9A96E]" />
              </motion.div>
            ))}
          </div>

          {/* Sidebar Panel: Loyalty & Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Loyalty Card */}
            <div className="bg-[#1A1A1A] p-6 rounded-sm text-white">
              <h3 className="text-xs uppercase tracking-widest mb-4 opacity-60">Loyalty Status</h3>
              <p
                className="text-xl font-serif mb-2"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Gold Member
              </p>
              <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                <div className="bg-[#C9A96E] h-full w-[65%]" />
              </div>
              <p className="text-[10px] mt-3 opacity-60 tracking-wider">Order 1 product to increase status</p>
            </div>

            {/* Quick-Look Recent Order Card */}
            <div className="bg-white p-6 rounded-sm border border-[#E8E8E4]">
              <h3 className="text-xs uppercase tracking-widest mb-4 text-[#1A1A1A]">Recent Order</h3>
              <div>
                <p className="text-sm font-medium">{profileData.recentOrder.id}</p>
                <p className="text-[11px] text-[#6B6B6B] mb-3">{profileData.recentOrder.date}</p>
                <span className="text-[9px] uppercase tracking-tighter bg-green-50 text-green-700 px-2 py-0.5 rounded-sm">
                  {profileData.recentOrder.status}
                </span>
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </div>
  )
}

export default ProfilePage