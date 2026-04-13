import { createContext, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle, AlertCircle, X } from 'lucide-react'

export const ToastContext = createContext()

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  // useCallback prevents unnecessary re-renders of components using showToast
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now()
    
    // Add new toast to the list
    setToasts((prev) => [...prev, { id, message, type }])

    // Auto-remove after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }, [])

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Toast Portal/Container */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9, transition: { duration: 0.2 } }}
              className="pointer-events-auto min-w-[300px] bg-white border border-[#E8E8E4] shadow-xl p-4 flex items-center justify-between gap-4 rounded-sm"
            >
              <div className="flex items-center gap-3">
                {toast.type === 'success' ? (
                  <CheckCircle size={18} className="text-[#C9A96E]" />
                ) : (
                  <AlertCircle size={18} className="text-red-500" />
                )}
                <p className="text-sm font-medium text-[#1A1A1A] tracking-wide">
                  {toast.message}
                </p>
              </div>
              <button 
                onClick={() => removeToast(toast.id)}
                className="text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}