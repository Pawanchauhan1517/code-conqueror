import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const slides = [
  { image: "/images/hero-man.png" },
  { image: "/images/hero-man.png" },
];

const strokeStyle = {
  WebkitTextStroke: "1.5px hsl(0 78% 52% / 0.6)",
  color: "transparent",
} as const;

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTextVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section
      className="relative h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: "hsl(var(--hero-bg))" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none z-[1]"
        style={{
          background: "radial-gradient(circle, hsl(0 78% 52% / 0.06) 0%, hsl(280 60% 40% / 0.04) 40%, transparent 70%)",
        }}
      />

      {/* Background typography — all outlined stroke */}
      <div className="absolute inset-0 flex flex-col items-start justify-center overflow-hidden pointer-events-none select-none z-[2] pl-[4vw]">
        {/* WE ARE */}
        <motion.div
          initial={{ opacity: 0, x: -120 }}
          animate={{ opacity: textVisible ? 1 : 0, x: textVisible ? 0 : -120 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="-mb-[2vw]"
        >
          <span
            className="text-[14vw] md:text-[11vw] font-display italic font-bold leading-[0.85] uppercase"
            style={{ ...strokeStyle, letterSpacing: "0.05em" }}
          >
            WE ARE
          </span>
        </motion.div>

        {/* CREATIVE DIGITAL */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: textVisible ? 1 : 0, x: textVisible ? 0 : -80 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="-mb-[2vw]"
        >
          <span
            className="text-[12vw] md:text-[9vw] font-display font-bold leading-[0.9] uppercase"
            style={{
              WebkitTextStroke: "2px hsl(0 78% 52% / 0.5)",
              color: "transparent",
              letterSpacing: "0.06em",
            }}
          >
            CREATIVE DIGITAL
          </span>
        </motion.div>

        {/* COMPANY */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: textVisible ? 1 : 0, y: textVisible ? 0 : 80 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span
            className="text-[16vw] md:text-[13vw] font-display font-bold leading-[0.8] uppercase"
            style={{
              WebkitTextStroke: "2px hsl(0 78% 52% / 0.35)",
              color: "transparent",
              letterSpacing: "0.06em",
            }}
          >
            COMPANY
          </span>
        </motion.div>
      </div>

      {/* Left circular image */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: textVisible ? 1 : 0, x: textVisible ? 0 : -80 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute left-0 top-[55%] -translate-y-1/2 z-[15] hidden xl:flex items-center"
      >
        <div className="w-[160px] h-[160px] rounded-full overflow-hidden -ml-[60px] border-2 border-primary/40 shadow-lg shadow-primary/10">
          <img src="/images/s-circle.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="ml-3 flex items-center">
          <ArrowRight size={14} className="text-foreground/40" />
        </div>
      </motion.div>

      {/* Right circular image */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: textVisible ? 1 : 0, x: textVisible ? 0 : 80 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute right-0 top-[55%] -translate-y-1/2 z-[15] hidden xl:flex items-center"
      >
        <div className="mr-3 flex items-center">
          <ArrowRight size={14} className="text-foreground/40" />
        </div>
        <div className="w-[160px] h-[160px] rounded-full overflow-hidden border-2 border-primary/40 shadow-lg shadow-primary/10" style={{ marginRight: "-60px" }}>
          <img src="/images/s-circle.png" alt="" className="w-full h-full object-cover scale-x-[-1]" />
        </div>
      </motion.div>

      {/* Hero person */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[48%] md:w-[35%] lg:w-[30%] h-full flex items-end pointer-events-none z-[8]">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={slides[currentSlide].image}
            alt="Creative professional"
            className="w-full h-auto max-h-[85vh] object-contain object-bottom"
            style={{ filter: "drop-shadow(0 10px 40px hsl(0 0% 0% / 0.5))" }}
            initial={{ opacity: 0, scale: 0.9, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -40 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </AnimatePresence>
      </div>

      {/* Right content */}
      <div className="container relative z-[20]">
        <div className="flex flex-col lg:flex-row items-center h-screen">
          <div className="hidden lg:block lg:w-[58%]" />
          <div className="lg:w-[42%] flex flex-col justify-center pt-16">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
              className="text-foreground/80 text-sm md:text-[15px] mb-8 leading-[1.8] text-center lg:text-right max-w-[320px] ml-auto"
            >
              CodeXConquer delivers modern digital solutions that blend creative design with smart development, helping businesses grow through scalable and impactful web and app experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
              className="flex justify-center lg:justify-end"
            >
              <Link
                to="/services"
                className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-7 pr-2.5 py-2.5 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-all hover:scale-105 shadow-xl shadow-primary/25"
              >
                GET STARTED
                <span className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
                  <ArrowRight size={15} />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom-left video button */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
        className="absolute bottom-16 md:bottom-20 left-6 md:left-14 z-[20]"
      >
        <button className="flex items-center gap-4 text-foreground group">
          <span className="w-14 h-14 md:w-[60px] md:h-[60px] rounded-full bg-primary flex items-center justify-center text-primary-foreground relative group-hover:scale-110 transition-transform shadow-xl shadow-primary/40">
            <Play size={16} className="ml-0.5" fill="currentColor" />
            <span className="absolute inset-[-5px] rounded-full border-2 border-primary/30 animate-ping" />
          </span>
          <div className="text-left">
            <span className="block font-semibold text-[15px] text-foreground">Watch Intro Video</span>
            <span className="block text-xs text-primary mt-0.5 font-medium">90 Seconds</span>
          </div>
        </button>
      </motion.div>

      {/* Right slide arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-[20] hidden lg:block"
      >
        <button
          onClick={nextSlide}
          className="w-11 h-11 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/50 hover:border-primary hover:text-primary transition-all duration-300 hover:scale-110"
        >
          <ArrowRight size={18} />
        </button>
      </motion.div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background/70 to-transparent z-[18] pointer-events-none" />
    </section>
  );
};

export default HeroSection;
