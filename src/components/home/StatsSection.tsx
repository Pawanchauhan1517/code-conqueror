import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const stats = [
  { value: 46, label: "(HTML, CSS, React)" },
  { value: 41, label: "Architecture (IA)" },
  { value: 95, label: "Client took the program" },
  { value: 85, label: "Usability Testing" },
];

const AnimatedCounter = ({ target, isInView }: { target: number; isInView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span>{count}</span>;
};

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 section-dark relative overflow-hidden">
      {/* Decorative star */}
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: -45 }}
        animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={{ duration: 0.8, type: "spring" }}
        className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block"
      >
        <svg width="60" height="60" viewBox="0 0 60 60" className="text-primary/20">
          <path d="M30 0 L36 24 L60 30 L36 36 L30 60 L24 36 L0 30 L24 24 Z" fill="currentColor" />
        </svg>
      </motion.div>

      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground block mb-3 group-hover:text-primary transition-colors duration-500">
                  <AnimatedCounter target={stat.value} isInView={isInView} />
                </span>
                <span className="text-sm text-muted-foreground font-medium">{stat.label}</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
