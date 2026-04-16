import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, X, Info } from 'lucide-react'

const Toast = ({ message, type = 'success', onClose }) => {
  const icons = {
    success: <CheckCircle size={18} className="text-green-500" />,
    error: <XCircle size={18} className="text-red-500" />,
    info: <Info size={18} className="text-[#C9A96E]" />,
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className="flex items-center gap-3 bg-white border border-[#E8E8E4] shadow-xl p-4 rounded-sm min-w-[240px] max-w-[90vw] pointer-events-auto"
    >
      <div className="shrink-0">{icons[type]}</div>
      
      <p className="flex-1 text-[11px] uppercase tracking-widest text-[#1A1A1A] font-medium">
        {message}
      </p>

      <button 
        onClick={onClose}
        className="text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors p-1"
      >
        <X size={14} />
      </button>
    </motion.div>
  )
}

export default Toast