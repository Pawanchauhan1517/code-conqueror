import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 rounded-full border border-primary/10"
        animate={isInView ? { scale: [0.8, 1.2, 1], opacity: [0, 0.3, 0.1] } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-48 h-48 rounded-full border border-primary/5"
        animate={isInView ? { scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05] } : {}}
        transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-4 h-4 rounded-full bg-primary/20"
        animate={isInView ? { y: [0, -20, 0], x: [0, 10, 0] } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-accent/20"
        animate={isInView ? { y: [0, 15, 0], x: [0, -8, 0] } : {}}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30, scale: 0.95, letterSpacing: "0em" }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1, letterSpacing: "0.04em" } : {}}
            transition={{ duration: 1, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-foreground mb-10 leading-[1.1]"
          >
            Looking for a Design Partner?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              to="/contactus"
              className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-10 pr-5 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
            >
              GET STARTED
              <span className="w-11 h-11 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
                <ArrowRight size={20} />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
