import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SectionHeadingProps {
  label?: string;
  title: string;
  className?: string;
}

const SectionHeading = ({ label, title, className = "" }: SectionHeadingProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className={`text-center mb-14 ${className}`}>
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <span className="text-xs font-semibold text-primary uppercase tracking-[0.25em]">
            {label}
          </span>
          <motion.span
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-12 h-[2px] bg-primary origin-left"
          />
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 25, letterSpacing: "0em" }}
        animate={isInView ? { opacity: 1, y: 0, letterSpacing: "0.06em" } : {}}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-[1.15]"
      >
        {title}
      </motion.h2>
    </div>
  );
};

export default SectionHeading;
