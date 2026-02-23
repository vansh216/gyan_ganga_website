import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from "motion/react"
import Button from './Button'
import Heading from './Heading'

// Floating ambient orb
const FloatingOrb = ({ size, x, y, delay, duration, color }) => (
  <motion.div
    className="absolute rounded-full blur-3xl pointer-events-none"
    style={{ width: size, height: size, left: x, top: y, background: color }}
    animate={{ y: [0, -35, 0], x: [0, 15, 0], scale: [1, 1.2, 1], opacity: [0.25, 0.55, 0.25] }}
    transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
  />
)

// Rising particle
const Particle = ({ x, y, delay }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      left: x,
      top: y,
      width: Math.random() > 0.5 ? 3 : 2,
      height: Math.random() > 0.5 ? 3 : 2,
      background: Math.random() > 0.5 ? 'rgba(250,197,70,0.7)' : 'rgba(180,160,255,0.5)',
    }}
    animate={{ opacity: [0, 1, 0], scale: [0, 1.8, 0], y: [0, -80] }}
    transition={{ duration: 3.5, delay, repeat: Infinity, ease: "easeOut" }}
  />
)

// Word-by-word 3D flip reveal
const WordReveal = ({ text, delay = 0, className }) => (
  <span className={className} style={{ perspective: '800px' }}>
    {text.split(" ").map((word, i) => (
      <motion.span
        key={i}
        className="inline-block mr-[0.22em]"
        initial={{ opacity: 0, y: 70, rotateX: -80 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ delay: delay + i * 0.14, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "bottom center" }}
      >
        {word}
      </motion.span>
    ))}
  </span>
)

// Animated gold border corner
const CornerAccent = ({ position }) => {
  const corners = {
    tl: { top: 20, left: 20, borderTop: '2px solid', borderLeft: '2px solid' },
    tr: { top: 20, right: 20, borderTop: '2px solid', borderRight: '2px solid' },
    bl: { bottom: 20, left: 20, borderBottom: '2px solid', borderLeft: '2px solid' },
    br: { bottom: 20, right: 20, borderBottom: '2px solid', borderRight: '2px solid' },
  }
  return (
    <motion.div
      className="absolute w-10 h-10 border-amber-400/60 hidden md:block"
      style={corners[position]}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2.2, duration: 0.6, ease: "easeOut" }}
    />
  )
}

const Main = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const bgScale = useTransform(scrollYProgress, [0, 0.4], [1, 1.08])
  const contentY = useTransform(scrollYProgress, [0, 0.4], [0, -60])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0])

  const particles = Array.from({ length: 22 }, (_, i) => ({
    x: `${(i * 41 + 7) % 94}%`,
    y: `${(i * 59 + 12) % 88}%`,
    delay: i * 0.3,
  }))

  return (
    <div id='home' className="font-semibold">

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center pt-16"
      >
        {/* Parallax background photo */}
        <motion.div
          className="absolute inset-0 bg-center bg-cover bg-[url('/gyan.jpeg')]"
          style={{ scale: bgScale }}
        />

        {/* Royal deep blue gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#05082e]/85 via-[#07104a]/50 to-[#020818]/90" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#030c3a]/70 via-transparent to-[#0a0530]/50" />
        {/* Gold shimmer at top */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />
        {/* Gold shimmer at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />

        {/* Grain texture for depth */}
        <motion.div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
          animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />

        {/* Ambient color orbs */}
        <FloatingOrb size={500} x="5%"  y="5%"  delay={0}   duration={8}  color="rgba(30,40,180,0.3)" />
        <FloatingOrb size={350} x="65%" y="0%"  delay={1.2} duration={10} color="rgba(250,180,30,0.18)" />
        <FloatingOrb size={300} x="70%" y="55%" delay={0.6} duration={7}  color="rgba(60,20,160,0.25)" />
        <FloatingOrb size={220} x="2%"  y="60%" delay={2}   duration={9}  color="rgba(200,150,10,0.15)" />
        <FloatingOrb size={180} x="40%" y="75%" delay={1.5} duration={6}  color="rgba(20,10,100,0.3)" />

        {/* Rising particles */}
        {particles.map((p, i) => <Particle key={i} {...p} />)}

        {/* Corner gold accents */}
        <CornerAccent position="tl" />
        <CornerAccent position="tr" />
        <CornerAccent position="bl" />
        <CornerAccent position="br" />

        {/* Animated grid lines */}
        {[0.3, 0.7].map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-px"
            style={{
              top: `${pos * 100}%`,
              background: 'linear-gradient(to right, transparent, rgba(250,197,70,0.08), transparent)'
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.3, duration: 2, ease: "easeOut" }}
          />
        ))}

        {/* Main content */}
        <motion.div
          className="relative z-10 flex flex-col items-center text-center px-6 gap-5 md:gap-7"
          style={{ y: contentY, opacity: contentOpacity }}
        >

          {/* Live badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, type: "spring" }}
            className="flex items-center gap-2 px-5 py-2 rounded-full backdrop-blur-md"
            style={{
              background: 'linear-gradient(135deg, rgba(250,197,70,0.12), rgba(30,50,180,0.15))',
              border: '1px solid rgba(250,197,70,0.35)',
              boxShadow: '0 0 24px rgba(250,197,70,0.1), inset 0 1px 0 rgba(255,255,255,0.08)'
            }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-amber-400"
              animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            <span className="text-amber-300/90 text-xs tracking-[0.22em] uppercase font-mono font-medium">
              Admissions Open 2026
            </span>
          </motion.div>

          {/* Main title — Gyan Ganga */}
          <div style={{ perspective: '1000px' }}>
            <h1
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[9rem] font-serif font-bold leading-none tracking-tight"
              style={{
                background: 'linear-gradient(135deg, #fde68a 0%, #fbbf24 35%, #fffbeb 60%, #f59e0b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: 'none',
                filter: 'drop-shadow(0 4px 24px rgba(250,180,30,0.4))',
              }}
            >
              <WordReveal text="Gyan Ganga" delay={0.8} />
            </h1>
          </div>

          {/* Sub title — Coaching Center */}
          <div style={{ perspective: '1000px' }}>
            <h2
              className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-mono tracking-widest"
              style={{
                color: '#e0e8ff',
                textShadow: '0 2px 20px rgba(100,130,255,0.5), 0 0 60px rgba(60,80,200,0.3)',
                letterSpacing: '0.2em'
              }}
            >
              <WordReveal text="Coaching Center" delay={1.15} />
            </h2>
          </div>

          {/* Gold ornament divider */}
          <motion.div
            className="flex items-center gap-3 w-full max-w-xs md:max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.6 }}
          >
            <motion.div
              className="flex-1 h-px"
              style={{ background: 'linear-gradient(to right, transparent, rgba(250,197,70,0.7))' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 2.1, duration: 0.8 }}
            />
            <motion.div
              initial={{ opacity: 0, rotate: 180, scale: 0 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ delay: 2.3, duration: 0.5, type: "spring" }}
              className="text-amber-400 text-xl select-none"
              style={{ filter: 'drop-shadow(0 0 8px rgba(250,197,70,0.8))' }}
            >
              ✦
            </motion.div>
            <motion.div
              className="flex-1 h-px"
              style={{ background: 'linear-gradient(to left, transparent, rgba(250,197,70,0.7))' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 2.1, duration: 0.8 }}
            />
          </motion.div>

          {/* Address */}
          <motion.p
            className="text-blue-100/80 text-sm sm:text-lg md:text-xl font-medium tracking-widest font-mono"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.7 }}
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.8)' }}
          >
            📍 Bachchhawan Varanasi pin-221011
          </motion.p>

          {/* CTA Button with gold glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.6, type: "spring", stiffness: 130 }}
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.96 }}
            className="mt-1 relative"
            style={{ filter: 'drop-shadow(0 4px 20px rgba(250,197,70,0.35))' }}
          >
            <Button />
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="flex gap-10 md:gap-20 mt-3 pt-4"
            style={{ borderTop: '1px solid rgba(250,197,70,0.15)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.7 }}
          >
            {[
              { num: "500+", label: "Students" },
              { num: "10+",  label: "Years" },
              { num: "95%",  label: "Results" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center gap-1"
                whileHover={{ y: -5, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span
                  className="text-2xl md:text-3xl font-bold font-mono"
                  style={{
                    background: 'linear-gradient(135deg, #fde68a, #f59e0b)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 0 8px rgba(250,180,30,0.5))'
                  }}
                >
                  {stat.num}
                </span>
                <span className="text-blue-200/50 text-[10px] tracking-[0.25em] uppercase">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 0.8 }}
        >
          <span className="text-amber-400/40 text-[9px] tracking-[0.35em] uppercase font-mono">Scroll</span>
          <motion.div
            className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
            style={{ border: '1px solid rgba(250,197,70,0.3)' }}
          >
            <motion.div
              className="w-1 h-2 rounded-full bg-amber-400/70"
              animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Teacher section — scroll reveal */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
      </motion.div>

    </div>
  )
}

export default Main