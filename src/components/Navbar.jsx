import { useState, useEffect } from 'react'
import Button from './Button'
import { Menu, X } from 'lucide-react'
import NavLinks from './NavLinks'
import { motion, AnimatePresence } from 'motion/react'

const Navbar = () => {
  const [IsOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { link: "home",    name: "Home" },
    { link: "teacher", name: "Teacher" },
    { link: "events",  name: "Events" },
    { link: "time",    name: "Classes & Time" },
    { link: "footer",  name: "Contact Us" },
  ]

  return (
    <div className='w-full fixed top-0 left-0 z-50'>
      {/* Gold top accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

      <motion.nav
        animate={{
          backgroundColor: scrolled
            ? 'rgba(4, 8, 46, 0.92)'
            : 'rgba(4, 8, 46, 0.75)',
          backdropFilter: 'blur(16px)',
          boxShadow: scrolled
            ? '0 4px 32px rgba(0,0,0,0.5), 0 1px 0 rgba(250,197,70,0.2)'
            : '0 1px 0 rgba(250,197,70,0.1)',
        }}
        transition={{ duration: 0.4 }}
        className='flex items-center justify-between px-6 md:px-12 h-16'
      >

        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="relative">
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ background: 'rgba(250,197,70,0.3)', filter: 'blur(8px)' }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <img
              className='w-10 h-10 rounded-full relative z-10 ring-2 ring-amber-400/50'
              src="logo.png"
              alt="logo"
            />
          </div>
          <h1
            className='text-xl font-serif font-bold'
            style={{
              background: 'linear-gradient(135deg, #fde68a, #fbbf24, #fffbeb)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 8px rgba(250,197,70,0.4))'
            }}
          >
            Gyan Ganga
          </h1>
        </motion.div>

        {/* Desktop nav links */}
        <motion.ul
          className='hidden md:flex items-center gap-8'
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {links.map((item, i) => (
            <motion.li
              key={item.link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className='relative group cursor-pointer'
            >
              <NavLinks link={item.link} name={item.name} />
              {/* Gold underline on hover */}
              <span
                className="absolute -bottom-1 left-0 w-0 h-[1.5px] group-hover:w-full transition-all duration-300 rounded-full"
                style={{ background: 'linear-gradient(to right, #fbbf24, #fde68a)' }}
              />
            </motion.li>
          ))}
          <motion.li
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{ filter: 'drop-shadow(0 2px 12px rgba(250,197,70,0.3))' }}
          >
            <Button />
          </motion.li>
        </motion.ul>

        {/* Mobile menu toggle */}
        <motion.button
          className="md:hidden text-amber-400 p-2 rounded-lg z-50"
          style={{ border: '1px solid rgba(250,197,70,0.3)', background: 'rgba(4,8,46,0.6)' }}
          onClick={() => setIsOpen(!IsOpen)}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <AnimatePresence mode="wait">
            {IsOpen
              ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X size={22} /></motion.span>
              : <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu size={22} /></motion.span>
            }
          </AnimatePresence>
        </motion.button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {IsOpen && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden w-full px-6 pb-8 pt-4 flex flex-col items-center gap-6"
            style={{
              background: 'rgba(4, 8, 46, 0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(250,197,70,0.2)',
              boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
            }}
          >
            {/* Gold divider */}
            <div className="w-24 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(250,197,70,0.6), transparent)' }} />

            <ul className='flex flex-col items-center gap-6 w-full'>
              {links.map((item, i) => (
                <motion.li
                  key={item.link}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.35 }}
                  className='text-blue-100 hover:text-amber-300 transition-colors duration-200 tracking-wide text-lg w-full text-center py-1'
                  style={{ borderBottom: '1px solid rgba(250,197,70,0.08)' }}
                  onClick={() => setIsOpen(false)}
                >
                  <NavLinks link={item.link} name={item.name} />
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                whileTap={{ scale: 0.97 }}
                style={{ filter: 'drop-shadow(0 2px 14px rgba(250,197,70,0.35))' }}
              >
                <Button />
              </motion.li>
            </ul>

            {/* Gold divider bottom */}
            <div className="w-24 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(250,197,70,0.4), transparent)' }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Navbar