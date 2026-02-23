import { useRef } from "react";
import { motion } from "motion/react";

const cards = [
  {
    img: "./teacher4.webp",
    name: "Mr. Rohan Mehta",
    subject: "Mathematics",
    info: "Rohan Mehta has been teaching mathematics for over 10 years. His calm and logical teaching style helps students understand complex problems easily.",
    icon: "∑",
  },
  {
    img: "./teacher1.jpeg",
    name: "Ms. Priya Sharma",
    subject: "English Literature",
    info: "Priya Sharma is passionate about literature and poetry. With 8 years of experience, she inspires students to explore English classics and modern writing.",
    icon: "✍",
  },
  {
    img: "./teacher5.jpeg",
    name: "Mr. Arjun Verma",
    subject: "Physics",
    info: "Arjun Verma brings science to life with real-world examples. He has a master's degree in physics and focuses on making concepts easy through experiments.",
    icon: "⚛",
  },
  {
    img: "./teacher2.jpg",
    name: "Ms. Sneha Nair",
    subject: "Chemistry",
    info: "Sneha Nair has been teaching chemistry for over 9 years. Her approach connects daily life with chemical reactions, making the subject interesting and relevant.",
    icon: "⚗",
  },
  {
    img: "./teacher6.jpeg",
    name: "Mr. Karan Singh",
    subject: "Computer Science",
    info: "Karan Singh loves coding and problem-solving. He teaches students how to build logical solutions and understand the fundamentals of software development.",
    icon: "⌨",
  },
  {
    img: "./teacher3.jpeg",
    name: "Ms. Aditi Patel",
    subject: "History",
    info: "Aditi Patel has a deep passion for history and culture. Her interactive lessons help students connect the past with today's world in meaningful ways.",
    icon: "📜",
  },
];

const TeacherCard = ({ card, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex-shrink-0 cursor-pointer"
      style={{ width: 260, height: 340 }}
    >
      {/* Card base */}
      <div
        className="relative w-full h-full rounded-2xl overflow-hidden transition-all duration-500"
        style={{
          border: "1px solid rgba(250,197,70,0.15)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
        }}
      >
        {/* Teacher photo — full card */}
        <img
          src={card.img || "/placeholder.png"}
          alt={card.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Default gradient overlay — always visible at bottom */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(to top, rgba(2,8,24,0.95) 0%, rgba(2,8,24,0.5) 45%, rgba(2,8,24,0.1) 100%)",
          }}
        />

        {/* Hover overlay — deep navy */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(160deg, rgba(5,8,46,0.96) 0%, rgba(3,6,35,0.98) 100%)",
          }}
        />

        {/* Gold top border on hover */}
        <div
          className="absolute inset-x-0 top-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(250,197,70,0.9), transparent)",
          }}
        />

        {/* DEFAULT STATE — name + subject at bottom */}
        <div className="absolute bottom-0 inset-x-0 p-5 group-hover:opacity-0 transition-opacity duration-300">
          {/* Subject pill */}
          <span
            className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full mb-2 inline-block"
            style={{
              background: "rgba(250,197,70,0.15)",
              border: "1px solid rgba(250,197,70,0.4)",
              color: "#fbbf24",
            }}
          >
            {card.subject}
          </span>
          <h3
            className="font-serif font-bold text-lg leading-tight"
            style={{
              background: "linear-gradient(135deg, #fde68a, #fbbf24)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {card.name}
          </h3>
        </div>

        {/* HOVER STATE — full info reveal */}
        <div className="absolute inset-0 flex flex-col justify-center items-center p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 text-center">
          {/* Subject icon */}
          <motion.div
            className="text-4xl mb-3 select-none"
            style={{ filter: "drop-shadow(0 0 12px rgba(250,197,70,0.6))" }}
          >
            {card.icon}
          </motion.div>

          {/* Subject badge */}
          <span
            className="text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-full mb-3 inline-block"
            style={{
              background: "rgba(250,197,70,0.12)",
              border: "1px solid rgba(250,197,70,0.4)",
              color: "#fbbf24",
            }}
          >
            {card.subject}
          </span>

          {/* Name */}
          <h3
            className="font-serif font-bold text-xl mb-3 leading-tight"
            style={{
              background: "linear-gradient(135deg, #fde68a, #fbbf24, #fffbeb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 8px rgba(250,197,70,0.4))",
            }}
          >
            {card.name}
          </h3>

          {/* Divider */}
          <div
            className="w-10 h-px mb-4"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(250,197,70,0.6), transparent)",
            }}
          />

          {/* Info */}
          <p
            className="font-mono text-xs leading-relaxed"
            style={{ color: "rgba(200,215,255,0.8)" }}
          >
            {card.info}
          </p>

          {/* Small avatar at bottom */}
          <div className="mt-5 relative">
            <div
              className="absolute inset-0 rounded-full blur-md"
              style={{ background: "rgba(250,197,70,0.3)", transform: "scale(1.4)" }}
            />
            <img
              src={card.img || "/placeholder.png"}
              alt={card.name}
              className="relative z-10 rounded-full object-cover"
              style={{
                width: 48,
                height: 48,
                border: "2px solid rgba(250,197,70,0.6)",
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function CardSlider() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 290, behavior: "smooth" });
    }
  };

  return (
    <div
      id="teacher"
      className="relative py-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #020818 0%, #030c3a 50%, #020818 100%)",
      }}
    >
      {/* Ambient orbs */}
      <motion.div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{ width: 500, height: 500, left: "5%", top: "0%", background: "rgba(25,35,160,0.1)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{ width: 350, height: 350, right: "5%", bottom: "5%", background: "rgba(250,180,30,0.07)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, delay: 1.5 }}
      />

      {/* Section heading */}
      <motion.div
        className="flex flex-col items-center mb-12 px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span
          className="text-xs font-mono tracking-[0.3em] uppercase mb-3"
          style={{ color: "rgba(250,197,70,0.65)" }}
        >
          Meet Our Educators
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
          Our Teachers
        </h2>
        <div className="flex items-center gap-3 mt-4">
          <div
            className="w-16 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(250,197,70,0.6))" }}
          />
          <span style={{ color: "#fbbf24", filter: "drop-shadow(0 0 6px rgba(250,197,70,0.8))" }}>✦</span>
          <div
            className="w-16 h-px"
            style={{ background: "linear-gradient(to left, transparent, rgba(250,197,70,0.6))" }}
          />
        </div>
        <p className="mt-3 text-xs font-mono tracking-widest"
          style={{ color: "rgba(250,197,70,0.35)" }}>
          HOVER OVER A CARD TO LEARN MORE
        </p>
      </motion.div>

      {/* Scroll strip */}
      <div className="relative">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #020818, transparent)" }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #020818, transparent)" }}
        />

        {/* Scrollable cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 px-16 overflow-x-auto pb-4"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <style>{`div::-webkit-scrollbar { display: none; }`}</style>
          {cards.map((card, i) => (
            <TeacherCard key={i} card={card} index={i} />
          ))}
        </div>
      </div>

      {/* Arrow controls */}
      <motion.div
        className="flex items-center justify-center gap-6 mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          onClick={() => scroll(-1)}
          whileHover={{ scale: 1.1, x: -3 }}
          whileTap={{ scale: 0.93 }}
          className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer font-mono text-sm"
          style={{
            background: "rgba(5,8,46,0.8)",
            border: "1px solid rgba(250,197,70,0.3)",
            color: "#fbbf24",
            boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
          }}
        >
          ◀
        </motion.button>

        {/* Decorative dot strip */}
        <div className="flex gap-1.5 items-center">
          {cards.map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "rgba(250,197,70,0.25)" }}
            />
          ))}
        </div>

        <motion.button
          onClick={() => scroll(1)}
          whileHover={{ scale: 1.1, x: 3 }}
          whileTap={{ scale: 0.93 }}
          className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer font-mono text-sm"
          style={{
            background: "linear-gradient(135deg, rgba(250,197,70,0.15), rgba(30,50,180,0.2))",
            border: "1px solid rgba(250,197,70,0.45)",
            color: "#fbbf24",
            boxShadow: "0 4px 20px rgba(250,197,70,0.12)",
          }}
        >
          ▶
        </motion.button>
      </motion.div>
    </div>
  );
}