import { motion } from 'motion/react'
import Heading from './Heading'

const events = [
  { img: "event1.jpeg", title: "Annual Prize Day" },
  { img: "event2.jpeg", title: "Science Exhibition" },
  { img: "event3.jpeg", title: "Cultural Fest" },
  { img: "event4.jpeg", title: "Sports Meet" },
  { img: "event5.avif", title: "Art Competition" },
  { img: "event6.jpeg", title: "Farewell Ceremony" },
]

const EventCard = ({ img, title, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    className="group relative overflow-hidden rounded-2xl cursor-pointer flex-shrink-0"
    style={{
      width: 320,
      height: 220,
      border: "1px solid rgba(250,197,70,0.12)",
      boxShadow: "0 4px 24px rgba(0,0,0,0.5)",
    }}
    whileHover={{ y: -6 }}
  >
    {/* Photo */}
    <img
      src={img}
      alt={title}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />

    {/* Default bottom gradient */}
    <div
      className="absolute inset-0 transition-opacity duration-500"
      style={{
        background: "linear-gradient(to top, rgba(2,8,24,0.9) 0%, rgba(2,8,24,0.3) 50%, transparent 100%)",
      }}
    />

    {/* Hover full overlay */}
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background: "linear-gradient(160deg, rgba(5,8,46,0.88) 0%, rgba(3,6,35,0.92) 100%)",
      }}
    />

    {/* Gold top line on hover */}
    <div
      className="absolute inset-x-0 top-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background: "linear-gradient(to right, transparent, rgba(250,197,70,0.9), transparent)",
      }}
    />

    {/* Default — title at bottom */}
    <div className="absolute bottom-0 inset-x-0 p-4 group-hover:opacity-0 transition-opacity duration-300">
      <h3
        className="font-serif font-bold text-base"
        style={{
          background: "linear-gradient(135deg, #fde68a, #fbbf24)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {title}
      </h3>
    </div>

    {/* Hover — centered reveal */}
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-3 group-hover:translate-y-0 text-center px-6">
      {/* Icon */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
        style={{
          background: "rgba(250,197,70,0.12)",
          border: "1px solid rgba(250,197,70,0.4)",
        }}
      >
        🎓
      </div>

      <h3
        className="font-serif font-bold text-lg"
        style={{
          background: "linear-gradient(135deg, #fde68a, #fbbf24, #fffbeb)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 0 8px rgba(250,197,70,0.4))",
        }}
      >
        {title}
      </h3>

      <div
        className="w-10 h-px"
        style={{
          background: "linear-gradient(to right, transparent, rgba(250,197,70,0.6), transparent)",
        }}
      />

      <span
        className="text-[10px] font-mono tracking-[0.2em] uppercase"
        style={{ color: "rgba(250,197,70,0.55)" }}
      >
        Gyan Ganga Event
      </span>
    </div>
  </motion.div>
)

const Events = () => (
  <div
    id="events"
    className="relative py-20 overflow-hidden"
    style={{
      background: "linear-gradient(180deg, #020818 0%, #040d2e 50%, #020818 100%)",
    }}
  >
    {/* Ambient orbs */}
    <motion.div
      className="absolute rounded-full blur-3xl pointer-events-none"
      style={{ width: 450, height: 450, right: "0%", top: "0%", background: "rgba(25,35,160,0.1)" }}
      animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
      transition={{ duration: 9, repeat: Infinity }}
    />
    <motion.div
      className="absolute rounded-full blur-3xl pointer-events-none"
      style={{ width: 300, height: 300, left: "5%", bottom: "10%", background: "rgba(250,180,30,0.07)" }}
      animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 7, repeat: Infinity, delay: 1.5 }}
    />

    {/* Section heading */}
    <motion.div
      className="flex flex-col items-center mb-14 px-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <span
        className="text-xs font-mono tracking-[0.3em] uppercase mb-3"
        style={{ color: "rgba(250,197,70,0.65)" }}
      >
        Life at Gyan Ganga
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
        Events
      </h2>
      <div className="flex items-center gap-3 mt-4">
        <div className="w-16 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.6))" }} />
        <span style={{ color: "#fbbf24", filter: "drop-shadow(0 0 6px rgba(250,197,70,0.8))" }}>✦</span>
        <div className="w-16 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(250,197,70,0.6))" }} />
      </div>
      <p className="mt-3 text-xs font-mono tracking-widest" style={{ color: "rgba(250,197,70,0.35)" }}>
        HOVER TO EXPLORE
      </p>
    </motion.div>

    {/* Masonry-style responsive grid */}
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {events.map((event, i) => (
          <EventCard key={i} img={event.img} title={event.title} index={i} />
        ))}
      </div>
    </div>

    {/* Bottom gold line */}
    <motion.div
      className="mx-auto mt-14 h-px max-w-xs"
      style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.3), transparent)" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    />
  </div>
)

export default Events