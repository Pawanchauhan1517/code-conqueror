import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";

const features = ["Responsive Design", "Productive Software", "Quality Product", "24/7 Online Support"];

const tags = [
  "Products Designs", "Application Development", "3D Animations",
  "Branding Designs", "Web Application Development", "3D Illustration Design",
  "Application Development", "Application Development", "Lack of Brand Differentiation",
  "User Interface Design", "Digital Marketing", "Application Development",
  "Outdated Designs", "Application Development", "User Interface Design", "Scaling Difficulties",
];

const tagRows = [
  tags.slice(0, 3),
  tags.slice(3, 7),
  tags.slice(7, 10),
  tags.slice(10, 14),
];

const WhyChooseUsSection = () => {
  const ref = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isTopInView = useInView(topRef, { once: true, margin: "-50px" });
  const isBottomInView = useInView(bottomRef, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="bg-background relative overflow-hidden">
      {/* Top: "Time to Toss Away" area */}
      <div ref={topRef} className="py-20 section-alt relative overflow-hidden">
        <div className="container relative z-10">
          {/* Smiley Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -30 }}
            animate={isTopInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.7, type: "spring", stiffness: 200, damping: 15 }}
            className="text-center mb-8"
          >
            <motion.img
              src="/images/smile-face.png"
              alt="Smile"
              className="w-20 h-20 md:w-24 md:h-24 mx-auto"
              animate={isTopInView ? { rotate: [0, 5, -5, 0] } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isTopInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground text-center mb-14 leading-tight"
            style={{ letterSpacing: "0.02em" }}
          >
            Time to Toss Away and Say Goodbye to Outdated Solutions.
          </motion.h2>

          {/* Scattered pill tags - pyramid layout */}
          <div className="max-w-5xl mx-auto space-y-3">
            {tagRows.map((row, rowIdx) => (
              <motion.div
                key={rowIdx}
                initial={{ opacity: 0, y: 30 }}
                animate={isTopInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + rowIdx * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-wrap justify-center gap-3"
              >
                {row.map((tag, i) => (
                  <motion.span
                    key={`${tag}-${rowIdx}-${i}`}
                    whileHover={{
                      scale: 1.08,
                      borderColor: "hsl(0 75% 55% / 0.5)",
                      color: "hsl(0 75% 55%)",
                      transition: { duration: 0.2 },
                    }}
                    className="px-5 py-2.5 rounded-full border border-border/40 text-sm text-muted-foreground font-medium whitespace-nowrap transition-colors cursor-default"
                    style={{
                      transform: `rotate(${(i % 3 - 1) * (rowIdx % 2 === 0 ? -3 : 4)}deg)`,
                    }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: Why Choose Us content */}
      <div ref={bottomRef} className="py-28 bg-background">
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image with blob/organic shape border */}
            <motion.div
              initial={{ opacity: 0, x: -60, rotate: -3 }}
              animate={isBottomInView ? { opacity: 1, x: 0, rotate: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative"
            >
              {/* Orange circle decoration */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isBottomInView ? { scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.6, type: "spring", stiffness: 200 }}
                className="absolute -top-5 -left-3 w-14 h-14 rounded-full z-20"
                style={{ background: "linear-gradient(135deg, hsl(var(--orange)), hsl(0 75% 55%))" }}
              />

              {/* Decorative dots grid */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isBottomInView ? { opacity: 0.15 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute top-4 right-4 grid grid-cols-5 gap-1.5 z-10"
              >
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                ))}
              </motion.div>

              {/* Purple blob */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isBottomInView ? { opacity: 0.6, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="absolute -top-8 right-16 w-20 h-20 rounded-full bg-accent/30 blur-sm z-0"
              />

              <div className="relative z-10">
                <div
                  className="relative overflow-hidden p-1"
                  style={{
                    borderRadius: "60% 40% 50% 50% / 50% 35% 65% 50%",
                    border: "3px solid hsl(var(--orange))",
                  }}
                >
                  <img
                    src="/images/about1.png"
                    alt="Team collaboration"
                    className="w-full h-auto object-cover aspect-[4/3]"
                    style={{
                      borderRadius: "58% 38% 48% 48% / 48% 33% 63% 48%",
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Right: text content */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={isBottomInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isBottomInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center gap-3 mb-5"
              >
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.25em]">
                  WHY CHOOSE US
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={isBottomInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="w-12 h-[2px] bg-primary origin-left"
                />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isBottomInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-8 leading-[1.1]"
                style={{ letterSpacing: "0.06em" }}
              >
                Experts Services to Transform Your Business
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isBottomInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="space-y-0.5 mb-8"
              >
                {[
                  "We provide tailored digital solutions that drive growth and innovations.",
                  "Our experts combine strategy, design, and technology to deliver results.",
                  "We mainly focus on scalable, reliable, and impactful business solutions.",
                  "From planning to execution, we help your business achieve success.",
                ].map((text, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    animate={isBottomInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.65 + i * 0.08 }}
                    className="text-muted-foreground leading-[1.8]"
                  >
                    {text}
                  </motion.p>
                ))}
              </motion.div>

              <div className="grid grid-cols-2 gap-x-10 gap-y-5 mb-10">
                {features.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isBottomInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    className="flex items-center gap-3 group cursor-default"
                  >
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-base font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300">{f}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isBottomInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.1 }}
              >
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-8 pr-3 py-3 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-all hover:scale-105 shadow-xl shadow-primary/20"
                >
                  GET STARTED
                  <span className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
