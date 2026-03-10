import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const services = [
  {
    num: "01",
    title: "App Development",
    description: "Transform your ideas into powerful mobile applications built with modern technology and seamless user experience. • iOS & Android Development • Cross-Platform Applications • Performance Optimization",
    icon: "/images/icon-app-dev.png",
    bgImage: "/images/service-card-bg1.jpg",
    hasBackground: false,
  },
  {
    num: "02",
    title: "Digital Marketing",
    description: "Boost your online presence with data-driven marketing strategies that attract, engage, and convert your audience. • SEO & Content Strategy • Social Media Marketing • Paid Advertising Campaigns",
    icon: "/images/icon-dm-card.png",
    bgImage: "/images/service-card-bg2.jpg",
    hasBackground: false,
  },
  {
    num: "03",
    title: "Web Development",
    description: "Build fast, responsive, and visually appealing websites that deliver exceptional performance on all devices. • Responsive Website Design • E-commerce Development • Custom Web Applications",
    icon: "/images/icon-web-dev.png",
    bgImage: "/images/service-card-bg3.jpg",
    hasBackground: false,
  },
  {
    num: "04",
    title: "UI/UX Design",
    description: "Create visually stunning and intuitive user interfaces that enhance usability and improve user engagement. • User Research & Wireframing • Interactive Prototyping • Usability Testing",
    icon: "/images/icon-uiux-card.png",
    bgImage: "/images/service-card-bg4.jpg",
    hasBackground: false,
  },
];

const workBullets = [
  { text: "User Research", color: "hsl(25 95% 52%)" },
  { text: "StoryBoard", color: "hsl(0 78% 52%)" },
  { text: "Wireframing", color: "hsl(228 25% 20%)" },
  { text: "Usability Testing", color: "hsl(180 60% 70%)" },
];

const stats = [
  { num: 46, label: "(HTML, CSS, React)" },
  { num: 41, label: "Architecture (IA)" },
  { num: 95, label: "Client took the program" },
  { num: 85, label: "Usability Testing" },
];

const brandLogos = [
  { name: "amazon", image: "/images/brand-amazon.png" },
  { name: "Google", image: "/images/brand-google.png" },
  { name: "Microsoft", image: "/images/brand-microsoft.png" },
  { name: "OLA", image: "/images/brand-ola.png" },
  { name: "Imart", image: "/images/brand-imart.png" },
  { name: "BEYOND", image: "/images/brand-beyond.png" },
];

const galleryImages = [
  "/images/gallery-ins5.jpg",
  "/images/gallery-ins4.jpg",
  "/images/gallery-ins3.jpg",
  "/images/gallery-ins2.jpg",
  "/images/gallery-ins1.jpg",
];

const avatarColors = [
  "hsl(0 78% 52%)",
  "hsl(25 95% 52%)",
  "hsl(260 60% 55%)",
  "hsl(180 60% 50%)",
];

/* ─── Animated Counter ─── */
const AnimatedCounter = ({ target }: { target: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 2,
      ease: [0.25, 0.46, 0.45, 0.94],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span ref={ref} className="text-7xl md:text-8xl lg:text-9xl font-display font-bold text-[hsl(0_0%_10%)] leading-none tabular-nums">
      {display}
    </span>
  );
};

/* ─── Service Card ─── */
const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
    whileHover={{ y: -10 }}
    className="group"
  >
    <Link
      to="/contactus"
      className={`block rounded-2xl overflow-hidden h-full relative transition-all duration-700 min-h-[480px] ${
        service.hasBackground
          ? ""
          : "bg-[hsl(0_0%_96%)] border border-[hsl(0_0%_90%)] hover:border-transparent"
      }`}
    >
      {/* Background image — always present, visibility depends on hasBackground or hover */}
      {service.bgImage && (
        <>
          <img
            src={service.bgImage}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 ${
              service.hasBackground
                ? "opacity-100 group-hover:grayscale-0"
                : "opacity-0 group-hover:opacity-100 group-hover:grayscale-0"
            }`}
          />
          <div className={`absolute inset-0 transition-all duration-700 ${
            service.hasBackground
              ? "bg-[hsl(0_0%_0%/0.6)] group-hover:bg-[hsl(0_0%_0%/0.5)]"
              : "bg-[hsl(0_0%_0%/0)] group-hover:bg-[hsl(0_0%_0%/0.6)]"
          }`} />
        </>
      )}

      {/* Number watermark */}
      <span className={`absolute top-4 right-6 text-[7rem] font-display font-bold leading-none select-none pointer-events-none transition-colors duration-700 ${
        service.hasBackground
          ? "text-[hsl(0_0%_100%/0.06)]"
          : "text-[hsl(0_0%_0%/0.04)] group-hover:text-[hsl(0_0%_100%/0.06)]"
      }`}>
        {service.num}
      </span>

      <div className="relative z-10 p-8 pt-8 flex flex-col h-full justify-between">
        <div>
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.15, rotate: 8 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className={`w-16 h-16 rounded-full flex items-center justify-center mb-8 transition-all duration-700 ${
              service.hasBackground
                ? "bg-[hsl(260_60%_55%/0.35)] backdrop-blur-md border border-[hsl(260_60%_55%/0.3)] shadow-lg shadow-[hsl(260_60%_55%/0.2)]"
                : "bg-[hsl(0_0%_100%)] shadow-lg border border-[hsl(0_0%_90%)] group-hover:bg-[hsl(260_60%_55%/0.35)] group-hover:backdrop-blur-md group-hover:border-[hsl(260_60%_55%/0.3)] group-hover:shadow-[hsl(260_60%_55%/0.2)]"
            }`}
          >
            <img src={service.icon} alt="" className="w-8 h-8 object-contain" />
          </motion.div>

          {/* Title */}
          <h3 className={`text-2xl md:text-[1.7rem] font-display font-bold mb-4 leading-tight transition-colors duration-700 ${
            service.hasBackground
              ? "text-[hsl(0_0%_100%)]"
              : "text-[hsl(0_0%_10%)] group-hover:text-[hsl(0_0%_100%)]"
          }`}>
            {service.title}
          </h3>

          {/* Description */}
          <p className={`text-sm leading-[1.85] mb-8 transition-colors duration-700 ${
            service.hasBackground
              ? "text-[hsl(0_0%_100%/0.75)]"
              : "text-[hsl(0_0%_45%)] group-hover:text-[hsl(0_0%_100%/0.75)]"
          }`}>
            {service.description}
          </p>
        </div>

        {/* Learn More button */}
        <div>
          <motion.span
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className={`inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-700 ${
              service.hasBackground
                ? "bg-[hsl(0_0%_100%/0.12)] backdrop-blur-md text-[hsl(0_0%_100%)] border border-[hsl(0_0%_100%/0.15)] group-hover:bg-[hsl(0_0%_100%/0.22)] group-hover:border-[hsl(0_0%_100%/0.3)]"
                : "bg-[hsl(0_0%_100%)] text-[hsl(260_60%_50%)] border border-[hsl(0_0%_88%)] shadow-sm group-hover:bg-[hsl(0_0%_100%/0.12)] group-hover:backdrop-blur-md group-hover:text-[hsl(0_0%_100%)] group-hover:border-[hsl(0_0%_100%/0.15)]"
            }`}
          >
            <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            LEARN MORE
          </motion.span>
        </div>
      </div>
    </Link>
  </motion.div>
);

/* ─── Page ─── */
const ServicesPage = () => {
  const workRef = useRef(null);
  const workInView = useInView(workRef, { once: true, margin: "-80px" });

  return (
    <Layout>
      <PageBanner
        title="Services"
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "Services" }]}
        backgroundImage="/images/banner-services.jpg"
      />

      {/* ═══ Services Cards ═══ */}
      <section className="py-24" style={{ background: "hsl(0 0% 97%)" }}>
        <div className="container max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[hsl(0_0%_10%)] leading-[1.1]">
              Our Services
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[hsl(0_0%_40%)] max-w-2xl mb-16 leading-relaxed"
          >
            Comprehensive digital solutions tailored to help your business grow and succeed online.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Work Starts Immediately ═══ */}
      <section ref={workRef} className="py-24" style={{ background: "hsl(0 0% 97%)" }}>
        <div className="container max-w-6xl">
          {/* Top: text left + main image right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={workInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(260_60%_55%)] mb-4 block"
              >
                ✦ IDEAS COME TO LIFE
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={workInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-[hsl(0_0%_10%)] leading-[1.1] mb-10"
              >
                Work Starts Immediately
              </motion.h2>

              <div className="space-y-5">
                {workBullets.map((bullet, i) => (
                  <motion.div
                    key={bullet.text}
                    initial={{ opacity: 0, x: -30 }}
                    animate={workInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                    className="flex items-center gap-4 group cursor-default"
                  >
                    <motion.span
                      whileHover={{ scale: 1.4, rotate: 45 }}
                      transition={{ type: "spring", stiffness: 400 }}
                      className="w-3.5 h-3.5 rounded-sm flex-shrink-0"
                      style={{ backgroundColor: bullet.color }}
                    />
                    <span className="text-lg font-display font-bold text-[hsl(0_0%_15%)] group-hover:text-[hsl(260_60%_55%)] transition-colors duration-300">
                      {bullet.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right - Main image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={workInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="rounded-2xl overflow-hidden group border border-[hsl(0_0%_90%)]"
            >
              <img
                src="/images/work-main.jpg"
                alt="Team collaboration"
                className="w-full h-72 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>

          {/* Bottom image grid: large left + 2 smaller right (matching reference) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {/* Large image */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="md:row-span-2 rounded-2xl overflow-hidden group border border-[hsl(0_0%_90%)] relative"
            >
              <img
                src="/images/work-1.jpg"
                alt="Work 1"
                className="w-full h-full min-h-[320px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Community badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-4 left-4 right-4 flex items-center gap-3"
              >
                <div className="flex -space-x-2">
                  {avatarColors.map((color, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 + i * 0.1, type: "spring", stiffness: 300 }}
                      className="w-9 h-9 rounded-full border-2 border-[hsl(0_0%_100%)]"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-xs font-medium text-[hsl(0_0%_30%)]">Joined Our Community</p>
                  <p className="text-sm font-bold text-[hsl(180_60%_40%)]">150k+ <span className="text-[hsl(0_0%_30%)]">Creators</span></p>
                </div>
              </motion.div>
            </motion.div>

            {/* Two smaller images */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl overflow-hidden group border border-[hsl(0_0%_90%)]"
            >
              <img
                src="/images/work-2.jpg"
                alt="Work 2"
                className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl overflow-hidden group border border-[hsl(0_0%_90%)]"
            >
              <img
                src="/images/work-3.jpg"
                alt="Work 3"
                className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ Brand Logos Marquee ═══ */}
      <section className="py-16 overflow-hidden border-y border-[hsl(0_0%_90%)]" style={{ background: "hsl(0 0% 100%)" }}>
        <div className="relative group">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10" style={{ background: "linear-gradient(to right, hsl(0 0% 100%), transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10" style={{ background: "linear-gradient(to left, hsl(0 0% 100%), transparent)" }} />

          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="flex items-center"
            style={{ width: "fit-content" }}
          >
            {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((brand, i) => (
              <motion.div
                key={`${brand.name}-${i}`}
                whileHover={{ scale: 1.2, y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="flex-shrink-0 mx-12 md:mx-16 cursor-pointer"
              >
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="h-14 md:h-16 lg:h-20 w-auto object-contain drop-shadow-sm hover:drop-shadow-lg transition-all duration-300"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ Stats Section ═══ */}
      <section className="py-28" style={{ background: "hsl(0 0% 100%)" }}>
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left - Heading */}
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(260_60%_55%)] mb-4 block"
              >
                ✦ IDEAS COME TO LIFE
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-[hsl(0_0%_10%)] leading-[1.1] mb-4"
              >
                Building better{" "}
                <span
                  className="italic font-normal block"
                  style={{
                    WebkitTextStroke: "1px hsl(0 0% 70%)",
                    color: "transparent",
                  }}
                >
                  Works Lives, Better
                </span>
                Organizations.
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-8"
              >
                <Link
                  to="/contactus"
                  className="inline-flex items-center gap-2 bg-[hsl(260_60%_65%)] text-[hsl(0_0%_100%)] px-8 py-3.5 rounded-lg font-semibold text-sm uppercase tracking-wider hover:bg-[hsl(260_60%_55%)] transition-all duration-300 hover:scale-105 shadow-lg shadow-[hsl(260_60%_55%/0.3)]"
                >
                  GET SERVICES
                </Link>
              </motion.div>
            </div>

            {/* Right - Stats 2x2 */}
            <div className="grid grid-cols-2 gap-x-12 gap-y-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 * i }}
                  className="text-center"
                >
                  <AnimatedCounter target={stat.num} />
                  {/* Star icon between row 1 and row 2 */}
                  {i === 1 && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                      className="absolute left-1/2 -translate-x-1/2 mt-2"
                    >
                      <img src="/images/star-icon.png" alt="" className="w-8 h-8" />
                    </motion.div>
                  )}
                  <div className="w-20 h-[1px] bg-[hsl(0_0%_82%)] mx-auto my-4" />
                  <p className="text-sm text-[hsl(0_0%_50%)] font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Gallery Strip ═══ */}
      <section className="overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex"
        >
          {[...galleryImages, ...galleryImages].map((img, i) => (
            <div
              key={`gallery-${i}`}
              className="flex-shrink-0 w-1/3 md:w-1/5 relative group overflow-hidden"
            >
              <img
                src={img}
                alt=""
                className="w-full h-56 md:h-72 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[hsl(0_0%_0%/0)] group-hover:bg-[hsl(0_0%_0%/0.3)] transition-colors duration-300 flex items-center justify-center">
                <motion.span
                  initial={{ scale: 0 }}
                  className="text-[hsl(0_0%_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15,3 21,3 21,9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </motion.span>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ═══ CTA Banner ═══ */}
      <section className="py-16" style={{ background: "hsl(0 0% 97%)" }}>
        <div className="container max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl overflow-hidden min-h-[200px] flex items-center"
            style={{
              background: "linear-gradient(135deg, hsl(0 78% 52% / 0.9), hsl(340 85% 60% / 0.8), hsl(260 60% 65% / 0.7))",
            }}
          >
            <img
              src="/images/service-card-bg1.jpg"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full px-10 md:px-16 py-12 gap-8">
              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[hsl(0_0%_100%)] leading-[1.1]"
              >
                Looking for a Design Partner?
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <Link
                  to="/contactus"
                  className="group flex-shrink-0 inline-flex items-center gap-3 bg-[hsl(0_78%_52%)] text-[hsl(0_0%_100%)] pl-8 pr-3 py-3.5 rounded-full font-semibold text-base uppercase tracking-wider hover:bg-[hsl(0_78%_45%)] transition-all hover:scale-105 shadow-xl"
                >
                  GET STARTED
                  <span className="w-10 h-10 rounded-full bg-[hsl(0_0%_100%/0.2)] flex items-center justify-center group-hover:bg-[hsl(0_0%_100%/0.3)] group-hover:rotate-45 transition-all duration-300">
                    <ArrowRight size={18} />
                  </span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ServicesPage;
