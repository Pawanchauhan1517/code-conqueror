import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import SectionHeading from "../SectionHeading";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Aashi Dutt",
    role: "Graphic Designer",
    text: "Working here has been a great learning experience for me. The team is welcoming and supportive, and I have had the opportunity to strengthen my existing skills while also learning new ones.",
    rating: 5,
    initials: "AD",
  },
  {
    name: "Vedanshi Gondhiya",
    role: "Team Lead (Graphic Designer)",
    text: "I am currently working here, and my experience has been very good so far. The mentors are supportive, helpful, and always ready to guide. and the work environment is professional and encouraging. Overall, Its Highly recommended for learning and growth.",
    rating: 5,
    initials: "VG",
  },
  {
    name: "Anjali Gupta",
    role: "HR Team Lead",
    text: "I am currently working with CodexConquer. I really enjoy working here as people are very supportive, friendly and always here to guide you. This experience truly given me the confidence to grow professionally.",
    rating: 5,
    initials: "AG",
  },
  {
    name: "Piyush Verma",
    role: "UI/UX Designer",
    text: "My journey at CodeXConquer was a genuinely valuable learning experience. I got real exposure to how design, strategy, and execution come together in a fast-moving digital environment.",
    rating: 5,
    initials: "PV",
  },
  {
    name: "Tanishk",
    role: "Video Editor",
    text: "As a Video Editor my working experience has been truly incredible. I appreciate the collaborative environment and the fact that I was given real projects to work on.",
    rating: 5,
    initials: "T",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  };
  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  const getVisibleIndices = () => {
    const len = testimonials.length;
    return [
      (current - 2 + len) % len,
      (current - 1 + len) % len,
      current,
      (current + 1) % len,
      (current + 2) % len,
    ];
  };

  const visibleIndices = getVisibleIndices();

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * 60, scale: 0.95 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: number) => ({ opacity: 0, x: dir * -60, scale: 0.95 }),
  };

  return (
    <section ref={ref} className="py-28 section-alt overflow-hidden relative">
      {/* Decorative quote marks */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute left-[15%] top-1/2 text-primary/5 text-[12rem] font-display leading-none pointer-events-none select-none"
      >
        "
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute right-[15%] top-1/2 text-primary/5 text-[12rem] font-display leading-none pointer-events-none select-none rotate-180"
      >
        "
      </motion.div>

      <div className="container">
        <SectionHeading label="Our testimonial" title="Our Team & Clients Say About Our Services" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          {/* Circular avatar carousel */}
          <div className="flex items-center justify-center gap-4 md:gap-8 mb-10">
            {visibleIndices.map((idx, pos) => {
              const isCenter = pos === 2;
              const isAdjacent = pos === 1 || pos === 3;
              return (
                <motion.button
                  key={`avatar-${idx}-${pos}`}
                  onClick={() => {
                    setDirection(pos < 2 ? -1 : 1);
                    setCurrent(idx);
                  }}
                  className={`rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                    isCenter
                      ? "w-24 h-24 md:w-32 md:h-32 ring-4 ring-primary bg-primary/20 text-primary"
                      : isAdjacent
                      ? "w-14 h-14 md:w-20 md:h-20 ring-2 ring-border bg-muted text-muted-foreground opacity-60"
                      : "w-10 h-10 md:w-14 md:h-14 ring-1 ring-border bg-muted text-muted-foreground opacity-30 hidden sm:flex"
                  }`}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  layout
                  transition={{ layout: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } }}
                >
                  <span className={`font-display font-bold ${isCenter ? "text-2xl md:text-3xl" : "text-sm md:text-base"}`}>
                    {testimonials[idx].initials}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Name and role */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center"
            >
              <h4 className="text-xl md:text-2xl font-display font-bold text-foreground uppercase tracking-wide">
                {testimonials[current].name}
              </h4>
              <p className="text-sm md:text-base text-primary mt-1 mb-6">
                {testimonials[current].role}
              </p>

              <p className="text-base md:text-lg text-muted-foreground italic leading-relaxed max-w-2xl mx-auto mb-6">
                "{testimonials[current].text}"
              </p>

              {/* Stars */}
              <div className="flex justify-center gap-1">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                  >
                    <Star className="w-5 h-5 text-[hsl(var(--orange))] fill-[hsl(var(--orange))]" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <motion.button
              onClick={prev}
              whileHover={{ scale: 1.15, borderColor: "hsl(0 75% 55%)" }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground/60 hover:border-primary hover:text-primary transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </motion.button>
            <motion.button
              onClick={next}
              whileHover={{ scale: 1.15, borderColor: "hsl(0 75% 55%)" }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground/60 hover:border-primary hover:text-primary transition-all duration-300"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
