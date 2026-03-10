import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const words = ["CODEXCONQUER", "CREATIVE", "DIGITAL", "COMPANY"];

const Diamond = () => (
  <span className="inline-flex items-center justify-center mx-4 md:mx-6">
    <span className="relative w-6 h-6 md:w-8 md:h-8">
      {/* Outer diamond - outline */}
      <span
        className="absolute inset-0 rotate-45 border-2 border-white/80"
        style={{ borderRadius: "2px" }}
      />
      {/* Inner diamond - filled */}
      <span
        className="absolute inset-[6px] md:inset-[8px] rotate-45 bg-[hsl(228_28%_12%)]"
        style={{ borderRadius: "1px" }}
      />
      {/* Center small diamond */}
      <span
        className="absolute inset-[10px] md:inset-[12px] rotate-45 border border-white/60"
        style={{ borderRadius: "1px" }}
      />
    </span>
  </span>
);

const GradientMarquee = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const repeated = [...words, ...words, ...words, ...words];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="overflow-hidden"
      style={{
        background: "linear-gradient(90deg, hsl(25 90% 52%) 0%, hsl(0 78% 52%) 35%, hsl(340 80% 50%) 65%, hsl(290 70% 55%) 100%)",
      }}
    >
      <div className="flex animate-marquee whitespace-nowrap py-5 md:py-6">
        {repeated.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-flex items-center">
            <span className="text-2xl md:text-4xl lg:text-5xl font-display font-bold uppercase tracking-wider text-white/95">
              {word}
            </span>
            <Diamond />
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default GradientMarquee;
