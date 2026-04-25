'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'About Us', href: '#' },
  { name: 'Courses', href: '#' },
  { name: 'Instructors', href: '#' },
  { name: 'Testimonials', href: '#' },
  { name: 'Blog', href: '#' },
  { name: 'Contact us', href: '#', hasArrow: true },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            {/* Circular logo with white border and inner filled circle */}
            <div className="relative w-10 h-10 lg:w-12 lg:h-12">
              <div className="absolute inset-0 rounded-full border-2 border-white" />
              <div className="absolute inset-[4px] rounded-full bg-white" />
            </div>
            <span className="text-white font-semibold text-lg lg:text-xl">
              DesignPro
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-700">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-1 px-3 py-2 text-white/80 text-sm hover:text-white transition-colors duration-200"
                >
                  {link.name}
                  {link.hasArrow && (
                    <span className="inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-black/95 border-t border-gray-800"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-white/80 hover:text-white transition-colors duration-200 py-2"
                >
                  <span className="flex items-center gap-2">
                    {link.name}
                    {link.hasArrow && <span>→</span>}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
