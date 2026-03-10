import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const items = ["CODEXCONQUER", "CREATIVE", "DIGITAL", "COMPANY"];

const MarqueeStrip = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="py-10 md:py-14 overflow-hidden section-dark"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((text, i) => (
          <span
            key={`${text}-${i}`}
            className="mx-2 text-5xl md:text-7xl lg:text-[5.5rem] font-display uppercase tracking-wide"
            style={{
              WebkitTextStroke: "1.5px hsl(0 78% 52% / 0.5)",
              color: "transparent",
              lineHeight: 1.1,
            }}
          >
            {text}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default MarqueeStrip;
