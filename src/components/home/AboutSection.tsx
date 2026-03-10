import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";

const features = ["Dedicated Team", "Clean Setup", "24/7 Support", "Winning Award"];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-28 bg-background overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <div className="relative min-h-[450px]">
            {/* Rotating dashed circle */}
            <motion.div
              className="absolute -top-8 -left-8 w-48 h-48 rounded-full border-2 border-dashed border-primary/20"
              animate={isInView ? { rotate: 360 } : {}}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            {/* Main image */}
            <motion.div
              initial={{ opacity: 0, x: -60, scale: 0.9 }}
              animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative z-10"
            >
              <img src="/images/about1.png" alt="About CodeXConquer" className="rounded-2xl w-3/4 shadow-2xl" />
            </motion.div>
            {/* Overlapping image */}
            <motion.div
              initial={{ opacity: 0, x: 60, y: 30, scale: 0.85 }}
              animate={isInView ? { opacity: 1, x: 0, y: 0, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute bottom-0 right-0 w-2/3 z-20"
            >
              <img src="/images/about2.png" alt="Our work" className="rounded-2xl shadow-2xl border-4 border-background" />
            </motion.div>
            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.6, delay: 1, type: "spring", stiffness: 200 }}
              className="absolute -bottom-2 left-4 bg-primary text-primary-foreground rounded-xl px-6 py-4 z-30 shadow-xl shadow-primary/30"
            >
              <span className="text-3xl font-display font-bold">2+</span>
              <span className="text-sm block font-medium">Years Experience</span>
            </motion.div>
          </div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="text-xs font-semibold text-primary uppercase tracking-[0.25em]">
                ABOUT COMPANY
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-12 h-[2px] bg-primary origin-left"
              />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30, letterSpacing: "0em" }}
              animate={isInView ? { opacity: 1, y: 0, letterSpacing: "0.06em" } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-[1.15]"
            >
              We Provide Modern Web and App Solutions
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-foreground/70 mb-3 leading-relaxed text-[15px]"
            >
              CodeXConquer is a digital solutions company dedicated to creating modern websites and applications that help businesses grow.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-foreground/70 mb-8 leading-relaxed text-[15px]"
            >
              We combine creativity, technology, and strategy to deliver scalable, user focused, and result driven digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-x-8 gap-y-4 mb-10"
            >
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                  whileHover={{ x: 6, transition: { duration: 0.2 } }}
                  className="flex items-center gap-3 group cursor-default"
                >
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-base font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300">{f}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link
                to="/services"
                className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-8 pr-4 py-3.5 rounded-full font-semibold text-base hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
              >
                GET STARTED
                <span className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
                  <ArrowRight size={18} />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
