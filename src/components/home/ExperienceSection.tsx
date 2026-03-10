import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const skills = [
  { label: "Digital Marketing", value: 85, color: "hsl(260 60% 55%)" },
  { label: "Web Development", value: 85, color: "hsl(145 70% 45%)" },
  { label: "App Development", value: 85, color: "hsl(45 95% 55%)" },
  { label: "UI/UX Design", value: 83, color: "hsl(0 75% 55%)" },
];

const AnimatedBar = ({
  value,
  color,
  isInView,
  delay,
}: {
  value: number;
  color: string;
  isInView: boolean;
  delay: number;
}) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => setWidth(value), delay * 1000);
    return () => clearTimeout(timer);
  }, [isInView, value, delay]);

  return (
    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
      <motion.div
        className="h-full rounded-full relative"
        style={{ backgroundColor: color }}
        initial={{ width: "0%" }}
        animate={{ width: `${width}%` }}
        transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          animate={width > 0 ? { x: "200%" } : {}}
          transition={{ duration: 1, delay: delay + 0.8, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
};

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-28 section-alt relative overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text + Progress Bars */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="text-xs font-semibold text-primary uppercase tracking-[0.25em]">
                OUR EXPERIENCES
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
              transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-[1.1]"
            >
              A Leading Creative Digital Company
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted-foreground mb-10 leading-[1.8] max-w-lg"
            >
              We deliver innovative web and app solutions. Helping businesses grow with smart digital strategies, Turning ideas into impactful digital experiences and Committed to creativity, quality, and results.
            </motion.p>

            {/* Progress bars */}
            <div className="space-y-6">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-foreground">{skill.label}</span>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.6 + i * 0.15 }}
                      className="text-sm font-bold"
                      style={{ color: skill.color }}
                    >
                      {skill.value}%
                    </motion.span>
                  </div>
                  <AnimatedBar
                    value={skill.value}
                    color={skill.color}
                    isInView={isInView}
                    delay={0.5 + i * 0.15}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Image with blob shape */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {/* Gradient circle decoration */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8, type: "spring" }}
              className="absolute -top-4 right-1/3 w-10 h-10 rounded-full z-20"
              style={{ background: "linear-gradient(135deg, hsl(var(--orange)), hsl(330 80% 55%))" }}
            />

            {/* Purple blob - top right */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 0.5 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -top-6 right-8 w-28 h-28 rounded-[40%_60%_65%_35%/55%_45%_55%_45%] bg-accent/25 blur-sm z-0"
            />

            {/* Purple blob - bottom right */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 0.4 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute -bottom-6 -right-4 w-24 h-24 rounded-[55%_45%_50%_50%/60%_40%_60%_40%] bg-accent/20 blur-sm z-0"
            />

            {/* Image with organic blob border */}
            <div className="relative z-10">
              <div
                className="p-[3px]"
                style={{
                  borderRadius: "45% 55% 40% 60% / 55% 45% 55% 45%",
                  background: "linear-gradient(135deg, hsl(var(--orange)), hsl(330 80% 55%), hsl(260 60% 55%))",
                }}
              >
                <img
                  src="/images/about2.png"
                  alt="Team working"
                  className="w-full h-auto object-cover aspect-[4/3]"
                  style={{
                    borderRadius: "44% 54% 39% 59% / 54% 44% 54% 44%",
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
