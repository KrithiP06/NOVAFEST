import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import {Menu, X, ArrowUpRight, Asterisk, LogIn, LogOut, LayoutDashboard,} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Events', href: '#events' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

function Navbar({ onLogin, onDashboard }) {
  const { user, loading, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const reduceMotion = useReducedMotion()

function handleLogin() {
  setIsOpen(false)
  onLogin()
}

function handleDashboard() {
  setIsOpen(false)
  onDashboard()
}

function handleLogout() {
  setIsOpen(false)
  logout()
}

  // Handle navigation scrolling
const handleNavigation = (event, href) => {
  event.preventDefault()

  const target = document.getElementById(href.slice(1))

  setIsOpen(false)

  if (!target) return

  if (window.location.hash !== href) {
    window.history.pushState(null, '', href)
  }

  requestAnimationFrame(() => {
    const navbarHeight =
      document.querySelector('header').offsetHeight

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight

    window.scrollTo({
  top: Math.max(0, targetPosition),
  left: 0,
  behavior: 'instant',
})
  })
}


  return (
    <header className="sticky top-0 z-50 w-full bg-void/95 backdrop-blur-md border-b border-cream/20">

      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between"
      >

        {/* NOVAFEST Logo */}
        <a
          href="#home"
          onClick={(event) => handleNavigation(event, '#home')}
          className="flex items-center gap-1"
        >
          <span className="font-display text-3xl md:text-4xl tracking-wide text-cream">
            NOVA<span className="text-solar">FEST</span>
          </span>

          <motion.span
            whileHover={{ rotate: reduceMotion ? 0 : 180 }}
            transition={{ duration: reduceMotion ? 0 : 0.5 }}
            className="text-lime"
          >
            <Asterisk size={30} strokeWidth={3} />
          </motion.span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-5">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(event) => handleNavigation(event, link.href)}
              className="group relative font-mono text-xs uppercase tracking-widest text-cream hover:text-lime transition-colors duration-300"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-lime group-hover:w-full transition-all duration-300" />
            </a>
          ))}

        </div>

        {/* Desktop Registration Button */}
        
{/* Desktop Account Controls */}
<div className="hidden lg:flex items-center gap-3">
  {!loading && (
    user ? (
      <>
        <button
          type="button"
          onClick={handleDashboard}
          className="flex items-center gap-2 border border-cream/30 px-3 py-3 font-mono text-xs uppercase hover:border-lime hover:text-lime transition-colors"
        >
          <LayoutDashboard size={17} />
          Dashboard
        </button>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Logout"
          title="Logout"
          className="border border-cream/30 p-3 text-cream hover:border-solar hover:text-solar transition-colors"
        >
          <LogOut size={18} />
        </button>
      </>
    ) : (
      <button
        type="button"
        onClick={handleLogin}
        className="flex items-center gap-2 border border-cream/30 px-4 py-3 font-mono text-xs uppercase hover:border-lime hover:text-lime transition-colors"
      >
        <LogIn size={17} />
        Login
      </button>
    )
  )}

  {user?.role !== 'admin' && (
    <motion.a
      href="#register"
      onClick={(event) => handleNavigation(event, '#register')}
      whileHover={{ scale: reduceMotion ? 1 : 1.05 }}
      whileTap={{ scale: reduceMotion ? 1 : 0.95 }}
      className="flex items-center gap-2 bg-lime text-void px-4 py-3 font-body font-bold text-sm uppercase hover:bg-solar transition-colors"
    >
      Register
      <ArrowUpRight size={18} />
    </motion.a>
  )}
</div>


        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="lg:hidden shrink-0 p-2 border border-cream/30 text-lime hover:border-lime transition-colors"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      {/* Animated Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
            className="absolute top-full left-0 right-0 lg:hidden overflow-hidden bg-void border-t border-cream/20"
          >
            <div className="px-6 py-6 flex flex-col gap-2">

              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{
                    opacity: 0,
                    x: reduceMotion ? 0 : -20,
                  }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.25,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                  onClick={(event) => handleNavigation(event, link.href)}
                  className="flex items-center justify-between py-4 border-b border-cream/20 group"
                >
                  <div className="flex items-center gap-4">

                    <span className="font-mono text-xs text-nova">
                      0{index + 1} /
                    </span>

                    <span className="font-display text-3xl uppercase text-cream group-hover:text-lime transition-colors">
                      {link.name}
                    </span>

                  </div>

                  <ArrowUpRight
                    size={24}
                    className="text-lime"
                  />
                </motion.a>
              ))}

              {/* Mobile Registration Button */}
              
{/* Mobile Account Controls */}
{!loading && (
  user ? (
    <div className="mt-4 grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={handleDashboard}
        className="flex items-center justify-center gap-2 border border-lime py-3 font-mono text-xs uppercase text-lime"
      >
        <LayoutDashboard size={18} />
        Dashboard
      </button>

      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center justify-center gap-2 border border-cream/30 py-3 font-mono text-xs uppercase hover:text-solar"
      >
        <LogOut size={18} />
        Logout
      </button>
    </div>
  ) : (
    <button
      type="button"
      onClick={handleLogin}
      className="mt-4 flex items-center justify-center gap-3 border border-lime py-4 font-bold uppercase text-lime"
    >
      <LogIn size={20} />
      Login / Signup
    </button>
  )
)}

{user?.role !== 'admin' && (
  <a
    href="#register"
    onClick={(event) => handleNavigation(event, '#register')}
    className="mt-2 flex items-center justify-center gap-3 bg-lime text-void py-4 font-bold uppercase hover:bg-solar transition-colors"
  >
    Register Now
    <ArrowUpRight size={20} />
  </a>
)}

<p className="mt-4 font-mono text-xs tracking-widest text-lime">
  ● SYSTEM ONLINE
</p>


            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  )
}

export default Navbar
