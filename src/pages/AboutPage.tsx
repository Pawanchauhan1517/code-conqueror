import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Plus, Minus, PlusCircle, Eye, Target, Instagram } from "lucide-react";

/* ─── Data ─── */
const services = [
  { title: "Digital Marketing", icon: "/images/icon-dm.png" },
  { title: "Web Development", icon: "/images/icon-web.png" },
  { title: "App Development", icon: "/images/icon-app.png" },
  { title: "UI/UX Design", icon: "/images/icon-uiux.png" },
  { title: "Online Courses", icon: "/images/icon-courses.png" },
];

const whyChooseItems = [
  {
    title: "Experienced Team",
    desc: "Our developers, marketers, and designers bring years of industry experience to the table.",
    icon: "/images/icon-experienced.png",
    percent: 92,
  },
  {
    title: "Customer-Centric Approach",
    desc: "We listen, understand, and tailor solutions that fit your business goals.",
    icon: "/images/icon-customer.png",
    percent: 60,
  },
  {
    title: "Cutting-Edge Technology",
    desc: "We stay ahead of trends to ensure your digital solutions are modern and future ready.",
    icon: "/images/icon-technology.png",
    percent: 85,
  },
];

const faqItems = [
  {
    title: "Affordable & Scalable",
    desc: "We offer flexible packages suitable for businesses of all sizes.",
  },
  {
    title: "Commitment to Excellence",
    desc: "Quality, precision, and performance in everything we do.",
  },
  {
    title: "24/7 Support",
    desc: "Our dedicated support team is always here to assist you with any challenges.",
  },
];

const galleryImages = [
  "/images/gallery-ins1.jpg",
  "/images/gallery-ins2.jpg",
  "/images/gallery-ins3.jpg",
  "/images/gallery-ins4.jpg",
  "/images/gallery-ins5.jpg",
];

/* ─── Animated Progress Bar ─── */
const AnimatedBar = ({ value, isInView, delay }: { value: number; isInView: boolean; delay: number }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => setWidth(value), delay * 1000);
    return () => clearTimeout(timer);
  }, [isInView, value, delay]);

  return (
    <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-4">
      <motion.div
        className="h-full rounded-full relative"
        style={{ background: "linear-gradient(90deg, hsl(var(--accent)), hsl(320 80% 55%))" }}
        initial={{ width: "0%" }}
        animate={{ width: `${width}%` }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        <motion.span
          className="absolute -right-4 -top-6 text-xs font-bold text-accent font-body"
          initial={{ opacity: 0 }}
          animate={width > 0 ? { opacity: 1 } : {}}
          transition={{ delay: delay + 1 }}
        >
          {value}%
        </motion.span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          initial={{ x: "-100%" }}
          animate={width > 0 ? { x: "200%" } : {}}
          transition={{ duration: 1, delay: delay + 0.8, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
};

/* ─── Main Page ─── */
const AboutPage = () => {
  const storyRef = useRef(null);
  const whyRef = useRef(null);
  const faqRef = useRef(null);
  const visionRef = useRef(null);
  const storyInView = useInView(storyRef, { once: true, margin: "-80px" });
  const whyInView = useInView(whyRef, { once: true, margin: "-80px" });
  const faqInView = useInView(faqRef, { once: true, margin: "-80px" });
  const visionInView = useInView(visionRef, { once: true, margin: "-80px" });
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <Layout>
      <PageBanner
        title="About Us"
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "About Us" }]}
        subtitle="CodeXConquer"
        description="Your trusted technology solutions provider specializing in app development, digital marketing, and web development services for businesses of all sizes."
        backgroundImage="/images/banner-about.jpg"
      />

      {/* ═══ Our Story + Services List ═══ */}
      <section ref={storyRef} className="py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/bg-about-story.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: Our Story */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                animate={storyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl lg:text-5xl font-display font-bold italic text-foreground mb-6 leading-[1.1]"
              >
                Our Story
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={storyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-foreground/55 mb-8 leading-relaxed font-display italic"
              >
                How we started and our journey to becoming a leading technology solutions provider.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={storyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-foreground/50 mb-10 leading-[1.9] text-[15px] font-body"
              >
                At CodeXConquer, we believe technology should simplify challenges and drive growth. We have helped hundreds of brands across e-commerce, education, healthcare, and fintech build innovative, secure, and results-driven solutions. We combine creativity, technical expertise, and strategy to deliver high-performing, visually appealing solutions. We prioritize transparency, client satisfaction, and long-term partnerships to achieve client goals.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={storyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-8 pr-3 py-3.5 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-all hover:scale-105 shadow-xl shadow-primary/25"
                >
                  Get Services
                  <span className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Services list */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            >
              {services.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, x: 40 }}
                  animate={storyInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                >
                  <Link
                    to="/services"
                    className="flex items-center justify-between py-5 border-b border-border/30 group hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="w-12 h-12 rounded-full bg-card border border-border/50 flex items-center justify-center group-hover:border-primary/50 transition-all duration-300 overflow-hidden"
                      >
                        <img src={s.icon} alt={s.title} className="w-7 h-7 object-contain" />
                      </motion.div>
                      <span className="font-display font-bold text-foreground text-lg group-hover:text-primary transition-colors duration-300">
                        {s.title}
                      </span>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.3, rotate: 45 }}
                      className="text-foreground/25 group-hover:text-primary transition-colors duration-300"
                    >
                      <ArrowUpRight size={24} />
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ Why Choose CodeXConquer ═══ */}
      <section ref={whyRef} className="py-28 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, hsl(228 30% 8%) 0%, hsl(260 25% 12%) 50%, hsl(228 25% 10%) 100%)" }} />
        {/* Decorative circles */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={whyInView ? { opacity: 0.12, scale: 1 } : {}}
          transition={{ duration: 1.2 }}
          className="absolute top-16 right-16 w-40 h-40 rounded-full border border-accent/30 hidden lg:block"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={whyInView ? { opacity: 0.08, scale: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="absolute top-10 right-8 w-24 h-24 rounded-full bg-accent/20 hidden lg:block"
        />

        <div className="container relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={whyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-20 uppercase tracking-wide leading-[1.1]"
          >
            WHY CHOOSE CODEXCONQUER
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Feature items */}
            <div className="space-y-10">
              {whyChooseItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={whyInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.18, ease: "easeOut" }}
                  className="border-b border-border/30 pb-8 group"
                >
                  <div className="flex gap-5">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center flex-shrink-0 group-hover:border-accent/40 transition-colors duration-300"
                    >
                      <img src={item.icon} alt={item.title} className="w-8 h-8 object-contain" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-display font-bold text-foreground mb-2 italic group-hover:text-accent transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-foreground/50 text-[15px] leading-relaxed font-body">
                        {item.desc}
                      </p>
                      <AnimatedBar value={item.percent} isInView={whyInView} delay={0.5 + i * 0.25} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right: Image */}
            <motion.div
              initial={{ opacity: 0, x: 80, scale: 0.85 }}
              animate={whyInView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/about-why-choose.png"
                  alt="Why Choose CodeXConquer"
                  className="w-full h-auto object-cover"
                />
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={whyInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -top-4 -right-4 w-full h-full border-2 border-primary/10 rounded-2xl -z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ Over 100+ Clients - FAQ Accordion ═══ */}
      <section ref={faqRef} className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(228 26% 6%) 0%, hsl(228 30% 10%) 50%, hsl(228 26% 6%) 100%)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Overlapping images */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={faqInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative min-h-[450px]"
            >
              <motion.div
                initial={{ opacity: 0, y: 40, rotate: -3 }}
                animate={faqInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="relative z-10 w-[65%]"
              >
                <img src="/images/about-faq1.jpg" alt="Team at work" className="rounded-2xl shadow-2xl w-full object-cover aspect-[3/4]" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 30 }}
                animate={faqInView ? { opacity: 1, scale: 1, x: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.5, type: "spring", stiffness: 120 }}
                className="absolute bottom-4 right-0 w-[55%] z-20"
              >
                <img src="/images/about-faq2.jpg" alt="Our workspace" className="rounded-2xl shadow-2xl border-4 border-background object-cover aspect-[4/3]" />
              </motion.div>
            </motion.div>

            {/* Right: FAQ accordion */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={faqInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center gap-2 mb-4"
              >
                <motion.span
                  animate={{ rotate: [0, 15, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-accent text-lg"
                >
                  ✦
                </motion.span>
                <span className="text-xs font-semibold text-accent uppercase tracking-[0.25em] font-body">
                  OVER 100+ CLIENTS
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-3xl md:text-4xl font-display font-bold text-foreground mb-10 leading-[1.15]"
              >
                Discover What Makes Us The Preferred Technology Partner For Businesses Worldwide
              </motion.h2>

              <div className="space-y-0">
                {faqItems.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={faqInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                    className="border-b border-border/30"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      className="w-full flex items-center justify-between py-5 text-left group"
                    >
                      <h3 className={`text-xl font-display font-bold transition-all duration-300 ${
                        openFaq === i ? "text-accent italic" : "text-foreground group-hover:text-accent"
                      }`}>
                        {item.title}
                      </h3>
                      <motion.span
                        animate={{ rotate: openFaq === i ? 180 : 0 }}
                        transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
                        className={`flex-shrink-0 transition-colors duration-300 ${openFaq === i ? "text-primary" : "text-foreground/25"}`}
                      >
                        {openFaq === i ? <Minus size={20} /> : <Plus size={20} />}
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-foreground/50 text-[15px] leading-relaxed pb-5 font-body">
                            {item.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ Vision & Mission ═══ */}
      <section ref={visionRef} className="py-28 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={visionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9 }}
              className="lg:col-span-1"
            >
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 leading-[1.1]">
                Our Vision <span className="italic text-foreground/60">&amp;</span> Mission
              </h2>
              <p className="text-foreground/50 mb-8 leading-relaxed font-body">
                Guiding principles that drive everything we do.
              </p>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={visionInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
                className="w-4 h-4 rounded-full bg-foreground/15 mb-10"
              />

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={visionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Link
                  to="/contactus"
                  className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-8 pr-3 py-3.5 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-all hover:scale-105 shadow-xl shadow-primary/25"
                >
                  GET IN TOUCH TODAY
                  <span className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Vision & Mission cards */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  num: "1",
                  title: "Our Vision",
                  icon: Eye,
                  desc: "To empower businesses by transforming innovative ideas into seamless digital experiences that drive growth.",
                  bullets: ["Digital Transformation", "Business Growth", "Seamless Experience"],
                },
                {
                  num: "2",
                  title: "Our Mission",
                  icon: Target,
                  desc: "To deliver high quality digital solutions that help businesses grow, stay competitive, & succeed in a rapidly changing world.",
                  bullets: ["Quality Digital Solutions", "Business Efficiency", "Customer Focus"],
                },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 60, scale: 0.9 }}
                  animate={visionInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.2, ease: "easeOut" }}
                  whileHover={{ y: -10, transition: { duration: 0.3, ease: "easeOut" } }}
                  className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden group hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-500"
                >
                  {/* Large background number */}
                  <span className="absolute top-4 right-6 text-8xl font-display font-bold text-foreground/[0.04] select-none group-hover:text-foreground/[0.08] transition-colors duration-500">
                    {card.num}
                  </span>

                  {/* Icon circle */}
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mb-6 shadow-lg shadow-accent/25 relative z-10"
                  >
                    <card.icon className="w-6 h-6 text-accent-foreground" />
                  </motion.div>

                  <h3 className="text-2xl font-display font-bold text-foreground mb-4 group-hover:text-accent transition-colors duration-300">
                    {card.title}
                  </h3>

                  <p className="text-foreground/50 text-[15px] leading-relaxed mb-6 font-body">
                    {card.desc}
                  </p>

                  {/* Divider */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={visionInView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + i * 0.15 }}
                    className="h-[1px] bg-border/50 mb-6 origin-left"
                  />

                  {/* Bullets */}
                  <ul className="space-y-3">
                    {card.bullets.map((bullet, j) => (
                      <motion.li
                        key={bullet}
                        initial={{ opacity: 0, x: -15 }}
                        animate={visionInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.6 + i * 0.2 + j * 0.1 }}
                        className="flex items-center gap-3 text-foreground/65 text-sm font-medium group-hover:text-foreground/80 transition-colors font-body"
                      >
                        <PlusCircle className="w-4 h-4 text-accent flex-shrink-0" />
                        {bullet}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Gallery Strip ═══ */}
      <GalleryStrip />

      {/* ═══ CTA Banner ═══ */}
      <CTABanner />
    </Layout>
  );
};

/* ─── Gallery Strip ─── */
const GalleryStrip = () => (
  <section className="overflow-hidden bg-background">
    <div className="flex animate-marquee" style={{ animationDuration: "25s" }}>
      {[...galleryImages, ...galleryImages, ...galleryImages, ...galleryImages].map((img, i) => (
        <div key={i} className="flex-shrink-0 w-[200px] md:w-[260px] h-[170px] md:h-[200px] relative group overflow-hidden cursor-pointer">
          <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/40 transition-all duration-500 flex items-center justify-center">
            <Instagram size={24} className="text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500" />
          </div>
        </div>
      ))}
    </div>
  </section>
);

/* ─── CTA Banner ─── */
const CTABanner = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 md:py-20 section-alt">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative rounded-2xl overflow-hidden group"
          style={{
            background: "linear-gradient(135deg, hsl(228, 30%, 18%) 0%, hsl(25, 85%, 45%) 30%, hsl(340, 70%, 55%) 60%, hsl(280, 45%, 60%) 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-15 bg-cover bg-center group-hover:scale-110 transition-transform duration-[1.5s]"
            style={{ backgroundImage: "url('/images/banner-services.jpg')" }}
          />
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-br-full" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/5 rounded-tl-full" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-14 md:py-18 gap-8">
            <motion.h3
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-2xl md:text-3xl lg:text-[2.5rem] font-display font-extrabold text-white leading-tight"
            >
              Looking for a Design Partner?
            </motion.h3>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <Link
                to="/contactus"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-[hsl(0,78%,52%)] to-[hsl(340,85%,50%)] text-white px-10 py-4 rounded-full font-bold uppercase tracking-[0.12em] text-sm shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500 group/btn"
              >
                GET STARTED
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:bg-white/30 transition-colors"
                >
                  <ArrowRight size={18} />
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPage;
