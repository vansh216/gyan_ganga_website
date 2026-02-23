import { motion } from 'motion/react'

const stats = [
  { num: "500+", label: "Students Enrolled" },
  { num: "10+",  label: "Years of Excellence" },
  { num: "95%",  label: "Success Rate" },
  { num: "6+",   label: "Expert Teachers" },
]

const highlights = [
  {
    icon: "🎯",
    title: "Focused Learning",
    desc: "Small batch sizes ensure every student gets personal attention and guided support throughout their academic journey.",
  },
  {
    icon: "📖",
    title: "Dual Board Expertise",
    desc: "We prepare students for both U.P. Board and C.B.S.E. examinations with tailored study material and exam strategies.",
  },
  {
    icon: "🏆",
    title: "Proven Results",
    desc: "Our students consistently achieve top ranks in board examinations, with a 95% success rate year after year.",
  },
  {
    icon: "❤️",
    title: "Nurturing Environment",
    desc: "We believe education goes beyond textbooks. We build confidence, character, and critical thinking in every student.",
  },
]

const About = () => (
  <div
    id="about"
    className="relative py-24 overflow-hidden"
    style={{
      background: "linear-gradient(180deg, #020818 0%, #040d2e 50%, #020818 100%)",
    }}
  >
    {/* Ambient orbs */}
    <motion.div
      className="absolute rounded-full blur-3xl pointer-events-none"
      style={{ width: 500, height: 500, left: "-10%", top: "10%", background: "rgba(25,35,160,0.12)" }}
      animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
      transition={{ duration: 9, repeat: Infinity }}
    />
    <motion.div
      className="absolute rounded-full blur-3xl pointer-events-none"
      style={{ width: 350, height: 350, right: "-5%", bottom: "10%", background: "rgba(250,180,30,0.08)" }}
      animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 7, repeat: Infinity, delay: 1.5 }}
    />

    <div className="max-w-6xl mx-auto px-6 md:px-12">

      {/* Section heading */}
      <motion.div
        className="flex flex-col items-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="text-xs font-mono tracking-[0.3em] uppercase mb-3"
          style={{ color: "rgba(250,197,70,0.65)" }}>
          Who We Are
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
          About Gyan Ganga
        </h2>
        <div className="flex items-center gap-3 mt-4">
          <div className="w-16 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.6))" }} />
          <span style={{ color: "#fbbf24", filter: "drop-shadow(0 0 6px rgba(250,197,70,0.8))" }}>✦</span>
          <div className="w-16 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(250,197,70,0.6))" }} />
        </div>
      </motion.div>

      {/* Top section — image + intro text */}
      <div className="flex flex-col lg:flex-row gap-12 items-center mb-20">

        {/* Image side */}
        <motion.div
          className="relative flex-shrink-0"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Outer glow ring */}
          <div
            className="absolute inset-0 rounded-2xl blur-2xl"
            style={{ background: "rgba(250,197,70,0.08)", transform: "scale(1.05)" }}
          />
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              width: 340,
              height: 400,
              border: "1px solid rgba(250,197,70,0.25)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
            }}
          >
            <img
              src="gyan.jpeg"
              alt="Gyan Ganga Coaching"
              className="w-full h-full object-cover"
            />
            {/* Overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(160deg, rgba(5,8,46,0.5) 0%, rgba(2,8,24,0.3) 60%, rgba(2,8,24,0.7) 100%)",
              }}
            />
            {/* Gold top line */}
            <div
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.8), transparent)" }}
            />
            {/* Floating badge */}
            <div
              className="absolute bottom-5 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full text-center whitespace-nowrap"
              style={{
                background: "rgba(5,8,46,0.85)",
                border: "1px solid rgba(250,197,70,0.4)",
                backdropFilter: "blur(12px)",
              }}
            >
              <span className="font-mono text-xs tracking-widest" style={{ color: "#fbbf24" }}>
                ✦ Est. 2014 · Varanasi ✦
              </span>
            </div>
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div
          className="flex flex-col gap-6 flex-1"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3
            className="font-serif font-bold text-2xl md:text-3xl leading-snug"
            style={{ color: "#e0e8ff" }}
          >
            A Decade of Shaping{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #fde68a, #fbbf24)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Brilliant Minds
            </span>
          </h3>

          <div className="w-12 h-px" style={{ background: "linear-gradient(to right, rgba(250,197,70,0.5), transparent)" }} />

          <p className="font-mono text-sm leading-7" style={{ color: "rgba(180,195,230,0.7)" }}>
            Gyan Ganga Coaching Center was founded with a single vision — to provide quality education to every student in Bachchhawan, Varanasi, regardless of their background. Over the past decade, we have grown into one of the most trusted coaching institutions in the region.
          </p>

          <p className="font-mono text-sm leading-7" style={{ color: "rgba(180,195,230,0.7)" }}>
            We specialise in preparing students of Class 9 to 12 for both U.P. Board and C.B.S.E. examinations. Our experienced faculty combines traditional teaching values with modern techniques to ensure each student not only passes but excels.
          </p>

          <p className="font-mono text-sm leading-7" style={{ color: "rgba(180,195,230,0.7)" }}>
            Located in the heart of Bachchhawan, our center has become a second home for hundreds of students — a place where curiosity is encouraged, hard work is celebrated, and every child's potential is recognised.
          </p>

          {/* Mission pill */}
          <div
            className="inline-flex items-center gap-3 px-5 py-3 rounded-xl mt-2 self-start"
            style={{
              background: "rgba(250,197,70,0.06)",
              border: "1px solid rgba(250,197,70,0.2)",
            }}
          >
            <span className="text-lg">🌟</span>
            <span className="font-mono text-xs tracking-wide" style={{ color: "rgba(250,197,70,0.7)" }}>
              Our Mission: Knowledge · Discipline · Excellence
            </span>
          </div>
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center justify-center py-8 rounded-2xl text-center"
            style={{
              background: "linear-gradient(160deg, #0a1055 0%, #050830 100%)",
              border: "1px solid rgba(250,197,70,0.15)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5, type: "spring" }}
            whileHover={{ y: -5, borderColor: "rgba(250,197,70,0.35)" }}
          >
            <span
              className="font-serif font-bold text-3xl md:text-4xl"
              style={{
                background: "linear-gradient(135deg, #fde68a, #fbbf24)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 10px rgba(250,197,70,0.4))",
              }}
            >
              {stat.num}
            </span>
            <span
              className="font-mono text-xs tracking-widest uppercase mt-2"
              style={{ color: "rgba(180,195,230,0.5)" }}
            >
              {stat.label}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Highlights grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {highlights.map((item, i) => (
          <motion.div
            key={i}
            className="flex gap-5 p-6 rounded-2xl group"
            style={{
              background: "rgba(250,197,70,0.03)",
              border: "1px solid rgba(250,197,70,0.1)",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{
              borderColor: "rgba(250,197,70,0.3)",
              background: "rgba(250,197,70,0.07)",
              y: -3,
            }}
          >
            {/* Icon */}
            <div
              className="w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center text-xl mt-0.5"
              style={{
                background: "rgba(250,197,70,0.08)",
                border: "1px solid rgba(250,197,70,0.2)",
              }}
            >
              {item.icon}
            </div>
            <div className="flex flex-col gap-2">
              <h4
                className="font-serif font-bold text-base"
                style={{
                  background: "linear-gradient(135deg, #fde68a, #fbbf24)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {item.title}
              </h4>
              <p className="font-mono text-xs leading-6" style={{ color: "rgba(180,195,230,0.6)" }}>
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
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

export default About