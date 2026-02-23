import { motion } from 'motion/react'

const Time = () => {
  const classes = [
    { label: "Class", value: "9, 10, 11 & 12" },
    { label: "Board", value: "U.P. Board" },
    { label: "Also", value: "C.B.S.E" },
  ]

  const timings = [
    { day: "Monday – Saturday", time: "Evening  4:30 PM – 7:00 PM", icon: "🌆" },
    { day: "Sunday", time: "Morning  7:00 AM – 9:00 AM", icon: "🌅" },
  ]

  return (
    <div
      id="time"
      className="relative py-20 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #020818 0%, #030c3a 50%, #020818 100%)",
      }}
    >
      {/* Ambient orbs */}
      <motion.div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{ width: 450, height: 450, left: "0%", top: "0%", background: "rgba(25,35,160,0.1)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{ width: 300, height: 300, right: "5%", bottom: "0%", background: "rgba(250,180,30,0.07)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, delay: 1.5 }}
      />

      {/* Section heading */}
      <motion.div
        className="flex flex-col items-center mb-16 px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="text-xs font-mono tracking-[0.3em] uppercase mb-3"
          style={{ color: "rgba(250,197,70,0.65)" }}>
          Academic Schedule
        </span>
        <h2
          className="text-4xl md:text-5xl font-serif font-bold text-center"
          style={{
            background: "linear-gradient(135deg, #fde68a, #fbbf24, #fffbeb)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 16px rgba(250,197,70,0.3))",
          }}
        >
          Classes & Timing
        </h2>
        <div className="flex items-center gap-3 mt-4">
          <div className="w-16 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.6))" }} />
          <span style={{ color: "#fbbf24", filter: "drop-shadow(0 0 6px rgba(250,197,70,0.8))" }}>✦</span>
          <div className="w-16 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(250,197,70,0.6))" }} />
        </div>
      </motion.div>

      {/* Cards row */}
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row gap-6 items-stretch justify-center">

        {/* ── Classes Card ── */}
        <motion.div
          className="relative flex-1 rounded-2xl overflow-hidden flex flex-col items-center justify-center p-10 gap-6"
          style={{
            background: "linear-gradient(160deg, #0a1055 0%, #050830 60%, #0d0835 100%)",
            border: "1px solid rgba(250,197,70,0.2)",
            boxShadow: "0 0 60px rgba(250,197,70,0.06), 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Gold top border */}
          <div className="absolute inset-x-0 top-0 h-[2px]"
            style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.8), transparent)" }} />

          {/* Icon */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-2"
            style={{
              background: "rgba(250,197,70,0.08)",
              border: "1px solid rgba(250,197,70,0.3)",
              boxShadow: "0 0 24px rgba(250,197,70,0.1)",
            }}
          >
            📚
          </div>

          {/* Title */}
          <h2
            className="font-serif font-bold text-3xl md:text-4xl tracking-wide"
            style={{
              background: "linear-gradient(135deg, #fde68a, #fbbf24, #fffbeb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 10px rgba(250,197,70,0.4))",
            }}
          >
            Classes
          </h2>

          {/* Divider */}
          <div className="w-12 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.5), transparent)" }} />

          {/* Class items */}
          <div className="flex flex-col items-center gap-4 w-full">
            {classes.map((item, i) => (
              <motion.div
                key={i}
                className="w-full flex items-center justify-between px-5 py-3 rounded-xl"
                style={{
                  background: "rgba(250,197,70,0.05)",
                  border: "1px solid rgba(250,197,70,0.12)",
                }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ borderColor: "rgba(250,197,70,0.35)", background: "rgba(250,197,70,0.09)" }}
              >
                <span className="text-xs font-mono tracking-widest uppercase"
                  style={{ color: "rgba(250,197,70,0.5)" }}>
                  {item.label}
                </span>
                <span className="font-serif font-bold text-lg"
                  style={{ color: "#e0e8ff" }}>
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Timing Card ── */}
        <motion.div
          className="relative flex-1 rounded-2xl overflow-hidden flex flex-col items-center justify-center p-10 gap-6"
          style={{
            background: "linear-gradient(160deg, #0a1055 0%, #050830 60%, #0d0835 100%)",
            border: "1px solid rgba(250,197,70,0.2)",
            boxShadow: "0 0 60px rgba(250,197,70,0.06), 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Gold top border */}
          <div className="absolute inset-x-0 top-0 h-[2px]"
            style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.8), transparent)" }} />

          {/* Icon */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-2"
            style={{
              background: "rgba(250,197,70,0.08)",
              border: "1px solid rgba(250,197,70,0.3)",
              boxShadow: "0 0 24px rgba(250,197,70,0.1)",
            }}
          >
            🕐
          </div>

          {/* Title */}
          <h2
            className="font-serif font-bold text-3xl md:text-4xl tracking-wide"
            style={{
              background: "linear-gradient(135deg, #fde68a, #fbbf24, #fffbeb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 10px rgba(250,197,70,0.4))",
            }}
          >
            Timing
          </h2>

          {/* Divider */}
          <div className="w-12 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.5), transparent)" }} />

          {/* Timing items */}
          <div className="flex flex-col gap-4 w-full">
            {timings.map((item, i) => (
              <motion.div
                key={i}
                className="w-full rounded-xl p-5 flex gap-4 items-start"
                style={{
                  background: "rgba(250,197,70,0.05)",
                  border: "1px solid rgba(250,197,70,0.12)",
                }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12 }}
                whileHover={{ borderColor: "rgba(250,197,70,0.35)", background: "rgba(250,197,70,0.09)" }}
              >
                <span className="text-2xl mt-0.5">{item.icon}</span>
                <div className="flex flex-col gap-1">
                  <span
                    className="font-serif font-bold text-base"
                    style={{
                      background: "linear-gradient(135deg, #fde68a, #fbbf24)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {item.day}
                  </span>
                  <span className="font-mono text-sm" style={{ color: "rgba(200,215,255,0.75)" }}>
                    {item.time}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Note */}
          <p className="text-center text-xs font-mono tracking-wide mt-2"
            style={{ color: "rgba(250,197,70,0.35)" }}>
            * All timings are in Indian Standard Time (IST)
          </p>
        </motion.div>
      </div>

      {/* Bottom gold line */}
      <motion.div
        className="mx-auto mt-16 h-px max-w-xs"
        style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.3), transparent)" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
    </div>
  )
}

export default Time