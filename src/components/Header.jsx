import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { HiMenu, HiX } from "react-icons/hi"

const Header = () => {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)

  const menuVariants = {
    hidden: { x: "100%" },
    visible: { x: 0, transition: { type: "tween", duration: 0.3 } },
    exit: { x: "100%", transition: { type: "tween", duration: 0.3 } },
  }

  const navItems = ["About", "Product", "Pricing", "Connect"]

  return (
    <header className="fixed top-0 w-full z-50 bg-gradient-to-r from-blue-500 to-gray-700 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-semibold uppercase tracking-wide text-slate-300 text-sm sm:text-base md:text-lg"
        >
          Skynetic
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm sm:text-base">
          {navItems.map((item) => (
            <span
              key={item}
              className="cursor-pointer text-slate-400 hover:text-slate-200 transition"
            >
              {item}
            </span>
          ))}
        </nav>

        {/* Desktop CTA */}
        <button
          onClick={() => navigate("/Signup")}
          className="hidden md:inline-block px-6 py-2 rounded-full font-medium bg-slate-300 text-gray-900 border border-slate-400 hover:bg-slate-200 hover:text-black transition text-sm sm:text-base"
        >
          Join Skynetic
        </button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-slate-300 text-2xl"
          onClick={() => setIsOpen(true)}
        >
          <HiMenu />
        </button>
      </div>

      {/* Mobile Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="fixed top-0 right-0 w-64 h-full bg-gradient-to-r from-blue-500 to-gray-700 z-50 shadow-xl flex flex-col p-6"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <button
                className="self-end text-slate-300 text-2xl mb-8"
                onClick={() => setIsOpen(false)}
              >
                <HiX />
              </button>

              <nav className="flex flex-col gap-6 flex-1">
                {navItems.map((item) => (
                  <span
                    key={item}
                    className="cursor-pointer text-slate-300 hover:text-slate-200 transition"
                    onClick={() => {
                      setIsOpen(false)
                      // Navigate or scroll logic here if needed
                    }}
                  >
                    {item}
                  </span>
                ))}
              </nav>

              <button
                onClick={() => {
                  setIsOpen(false)
                  navigate("/Signup")
                }}
                className="mt-auto px-6 py-2 rounded-full font-medium bg-slate-300 text-gray-900 border border-slate-400 hover:bg-slate-200 hover:text-black transition"
              >
                Join Skynetic
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header


