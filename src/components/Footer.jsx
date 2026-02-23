import { motion } from 'motion/react'
import Button from './Button'
import NavLinks from './NavLinks'

const links = [
  { link: "home",    name: "Home" },
  { link: "teacher", name: "Teacher" },
  { link: "events",  name: "Events" },
  { link: "time",    name: "Classes & Time" },
  { link: "footer",  name: "Contact Us" },
]

const contacts = [
  { icon: "📞", value: "8957511120" },
  { icon: "📞", value: "8795899391" },
  { icon: "✉️", value: "vanshkumarp5@gmail.com" },
]

const Footer = () => (
  <div
    id="footer"
    className="relative overflow-hidden"
    style={{
      background: "linear-gradient(180deg, #020818 0%, #010610 100%)",
      borderTop: "1px solid rgba(250,197,70,0.15)",
    }}
  >
    {/* Gold top shimmer */}
    <div
      className="absolute inset-x-0 top-0 h-[2px]"
      style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.7), transparent)" }}
    />

    {/* Ambient orb */}
    <motion.div
      className="absolute rounded-full blur-3xl pointer-events-none"
      style={{ width: 400, height: 400, left: "30%", top: "-20%", background: "rgba(25,35,160,0.08)" }}
      animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 10, repeat: Infinity }}
    />

    {/* Main footer content */}
    <div className="max-w-6xl mx-auto px-6 md:px-12 pt-16 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

        {/* ── Brand ── */}
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: "rgba(250,197,70,0.25)", filter: "blur(10px)", transform: "scale(1.3)" }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <img
                src="logo.png"
                alt="logo"
                className="relative z-10 w-14 h-14 rounded-full"
                style={{ border: "2px solid rgba(250,197,70,0.5)", boxShadow: "0 0 20px rgba(250,197,70,0.2)" }}
              />
            </div>
            <div>
              <h1
                className="font-serif font-bold text-2xl leading-tight"
                style={{
                  background: "linear-gradient(135deg, #fde68a, #fbbf24, #fffbeb)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "drop-shadow(0 0 8px rgba(250,197,70,0.3))",
                }}
              >
                Gyan Ganga
              </h1>
              <p className="font-mono text-xs tracking-widest" style={{ color: "rgba(250,197,70,0.5)" }}>
                COACHING CENTER
              </p>
            </div>
          </div>

          <p className="font-mono text-sm leading-relaxed" style={{ color: "rgba(180,195,230,0.55)" }}>
            Empowering students with knowledge and discipline since over a decade. Building brighter futures one student at a time.
          </p>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm" style={{ color: "rgba(250,197,70,0.5)" }}>📍</span>
            <span className="font-mono text-xs" style={{ color: "rgba(180,195,230,0.5)" }}>
              Bachchhawan, Varanasi — Pin 221011
            </span>
          </div>
        </motion.div>

        {/* ── Quick Links ── */}
        <motion.div
          className="flex flex-col gap-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div>
            <span className="text-xs font-mono tracking-[0.25em] uppercase" style={{ color: "rgba(250,197,70,0.55)" }}>
              Quick Access
            </span>
            <div className="mt-2 w-10 h-px" style={{ background: "linear-gradient(to right, rgba(250,197,70,0.5), transparent)" }} />
          </div>

          <ul className="flex flex-col gap-3">
            {links.map((item, i) => (
              <motion.li
                key={i}
                className="group flex items-center gap-2 cursor-pointer"
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.07 }}
                whileHover={{ x: 4 }}
              >
                <span
                  className="w-1 h-1 rounded-full transition-all duration-300 group-hover:w-3"
                  style={{ background: "rgba(250,197,70,0.4)" }}
                />
                <span
                  className="font-mono text-sm transition-colors duration-300"
                  style={{ color: "rgba(180,195,230,0.55)" }}
                >
                  <NavLinks link={item.link} name={item.name} />
                </span>
              </motion.li>
            ))}
            <motion.li
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="mt-2"
              style={{ filter: "drop-shadow(0 2px 10px rgba(250,197,70,0.25))" }}
            >
              <Button />
            </motion.li>
          </ul>
        </motion.div>

        {/* ── Contact ── */}
        <motion.div
          className="flex flex-col gap-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div>
            <span className="text-xs font-mono tracking-[0.25em] uppercase" style={{ color: "rgba(250,197,70,0.55)" }}>
              Contact Us
            </span>
            <div className="mt-2 w-10 h-px" style={{ background: "linear-gradient(to right, rgba(250,197,70,0.5), transparent)" }} />
          </div>

          <div className="flex flex-col gap-3">
            {contacts.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer group"
                style={{
                  background: "rgba(250,197,70,0.04)",
                  border: "1px solid rgba(250,197,70,0.1)",
                }}
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.09 }}
                whileHover={{
                  borderColor: "rgba(250,197,70,0.3)",
                  background: "rgba(250,197,70,0.08)",
                  x: -3,
                }}
              >
                <span className="text-base">{item.icon}</span>
                <span
                  className="font-mono text-sm transition-colors duration-300 group-hover:text-amber-300"
                  style={{ color: "rgba(180,195,230,0.6)" }}
                >
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Opening hours mini-card */}
          <div
            className="rounded-xl p-4 mt-2"
            style={{
              background: "rgba(250,197,70,0.04)",
              border: "1px solid rgba(250,197,70,0.1)",
            }}
          >
            <p className="text-xs font-mono tracking-widest uppercase mb-2" style={{ color: "rgba(250,197,70,0.45)" }}>
              Open Hours
            </p>
            <p className="font-mono text-xs" style={{ color: "rgba(180,195,230,0.55)" }}>
              Mon–Sat &nbsp;·&nbsp; 4:30 PM – 7:00 PM
            </p>
            <p className="font-mono text-xs mt-1" style={{ color: "rgba(180,195,230,0.55)" }}>
              Sunday &nbsp;&nbsp;&nbsp;&nbsp;·&nbsp; 7:00 AM – 9:00 AM
            </p>
          </div>
        </motion.div>
      </div>

      {/* Divider */}
      <motion.div
        className="my-10 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.2), transparent)" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />

      {/* Bottom bar */}
      <motion.div
        className="flex flex-col md:flex-row items-center justify-between gap-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <p className="font-mono text-xs" style={{ color: "rgba(180,195,230,0.3)" }}>
          © {new Date().getFullYear()} Gyan Ganga Coaching Center. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          <span style={{ color: "#fbbf24", fontSize: 10, filter: "drop-shadow(0 0 4px rgba(250,197,70,0.6))" }}>✦</span>
          <p className="font-mono text-xs" style={{ color: "rgba(180,195,230,0.3)" }}>
            Bachchhawan, Varanasi
          </p>
          <span style={{ color: "#fbbf24", fontSize: 10, filter: "drop-shadow(0 0 4px rgba(250,197,70,0.6))" }}>✦</span>
        </div>
      </motion.div>
    </div>
  </div>
)

export default Footer