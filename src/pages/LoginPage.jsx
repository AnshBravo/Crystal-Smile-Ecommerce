import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '../services/firebase'
import { fadeUp, staggerContainer } from '../utils/animations'

const LoginPage = () => {
  const [isSignUp, setIsSignUp] = useState(false)
  const [isForgotPassword, setIsForgotPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [loading, setLoading] = useState(false)

  const { login, signup, loginWithGoogle, user } = useAuth()
  const navigate = useNavigate()

  if(user) navigate('/')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setLoading(true)

    try {
      if(isSignUp) {
        await signup(email, password, displayName)
      } else {
        await login(email, password)
      }
      navigate('/')
    } catch(err) {
      setError(getFriendlyError(err.code))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError(null)
    setLoading(true)
    try {
      await loginWithGoogle()
      navigate('/')
    } catch(err) {
      console.log('Firebase error code:', err.code) // add this
    console.log('Firebase error message:', err.message) // add this
      setError(getFriendlyError(err.code))
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setLoading(true)
    try {
      await sendPasswordResetEmail(auth, email)
      setSuccess('Reset link sent. Check your inbox.')
    } catch(err) {
      setError(getFriendlyError(err.code))
    } finally {
      setLoading(false)
    }
  }

  const getFriendlyError = (code) => {
    switch(code) {
      case 'auth/user-not-found': return 'No account found with this email.'
      case 'auth/wrong-password': return 'Incorrect password. Try again.'
      case 'auth/email-already-in-use': return 'An account with this email already exists.'
      case 'auth/weak-password': return 'Password must be at least 6 characters.'
      case 'auth/invalid-email': return 'Please enter a valid email address.'
      case 'auth/too-many-requests': return 'Too many attempts. Please try again later.'
      case 'auth/popup-closed-by-user': return 'Google sign in was cancelled.'
      default: return 'Something went wrong. Please try again.'
    }
  }

  const switchMode = (mode) => {
    setIsSignUp(mode === 'signup')
    setIsForgotPassword(mode === 'forgot')
    setError(null)
    setSuccess(null)
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-md">

        {/* Logo */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-center mb-12"
        >
          <Link
            to="/"
            className="text-3xl tracking-[0.3em] uppercase font-light text-[#1A1A1A]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Crystal Smile
          </Link>
          <p className="text-xs tracking-widest uppercase text-[#6B6B6B] mt-3">
            {isForgotPassword
              ? 'Reset your password'
              : isSignUp
              ? 'Create your account'
              : 'Welcome back'}
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-white border border-[#E8E8E4] p-8 md:p-10"
        >
          <AnimatePresence mode="wait">

            {/* ── FORGOT PASSWORD ── */}
            {isForgotPassword && (
              <motion.div
                key="forgot"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
              >
                <motion.form
                  variants={fadeUp}
                  onSubmit={handleForgotPassword}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border-b border-[#E8E8E4] pb-2 text-sm outline-none focus:border-[#C9A96E] transition-colors bg-transparent placeholder:text-[#6B6B6B]/50"
                    />
                  </div>

                  {error && <p className="text-xs text-red-500">{error}</p>}
                  {success && <p className="text-xs text-green-600">{success}</p>}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#1A1A1A] text-white text-xs tracking-widest uppercase py-4 hover:bg-[#C9A96E] transition-colors duration-300 disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Send Reset Link'}
                  </button>

                  <p className="text-center text-xs text-[#6B6B6B]">
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="text-[#C9A96E] hover:text-[#1A1A1A] transition-colors"
                    >
                      Back to login
                    </button>
                  </p>
                </motion.form>
              </motion.div>
            )}

            {/* ── LOGIN / SIGNUP ── */}
            {!isForgotPassword && (
              <motion.div
                key={isSignUp ? 'signup' : 'login'}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
              >
                <motion.form
                  variants={fadeUp}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Display name — signup only */}
                  {isSignUp && (
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Your name"
                        className="w-full border-b border-[#E8E8E4] pb-2 text-sm outline-none focus:border-[#C9A96E] transition-colors bg-transparent placeholder:text-[#6B6B6B]/50"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border-b border-[#E8E8E4] pb-2 text-sm outline-none focus:border-[#C9A96E] transition-colors bg-transparent placeholder:text-[#6B6B6B]/50"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-[10px] tracking-widest uppercase text-[#6B6B6B]">
                        Password
                      </label>
                      {!isSignUp && (
                        <button
                          type="button"
                          onClick={() => switchMode('forgot')}
                          className="text-[10px] tracking-widest uppercase text-[#C9A96E] hover:text-[#1A1A1A] transition-colors"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter Password"
                      className="w-full border-b border-[#E8E8E4] pb-2 text-sm outline-none focus:border-[#C9A96E] transition-colors bg-transparent placeholder:text-[#6B6B6B]/50"
                    />
                  </div>

                  {error && <p className="text-xs text-red-500">{error}</p>}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#1A1A1A] text-white text-xs tracking-widest uppercase py-4 hover:bg-[#C9A96E] transition-colors duration-300 disabled:opacity-50"
                  >
                    {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
                  </button>
                </motion.form>

                {/* Divider */}
                <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-[#E8E8E4]" />
                  <p className="text-[10px] tracking-widest uppercase text-[#6B6B6B]">or</p>
                  <div className="flex-1 h-px bg-[#E8E8E4]" />
                </div>

                {/* Google */}
                <button
                  onClick={handleGoogle}
                  disabled={loading}
                  className="w-full border border-[#E8E8E4] text-[#1A1A1A] text-xs tracking-widest uppercase py-4 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </button>

                {/* Toggle login/signup */}
                <p className="text-center text-xs text-[#6B6B6B] mt-6">
                  {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                  <button
                    type="button"
                    onClick={() => switchMode(isSignUp ? 'login' : 'signup')}
                    className="ml-1 text-[#C9A96E] hover:text-[#1A1A1A] transition-colors tracking-wide"
                  >
                    {isSignUp ? 'Sign in' : 'Create one'}
                  </button>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}

export default LoginPage