import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Visa Direct",
    description:
      "Visa Direct – It is an education and immigration consultancy offering study abroad guidance, visa assistance, and global career support.",
    image: "/images/portfolio-visa.jpg",
    link: "https://visadirect.lk/",
  },
  {
    title: "El Broasteria",
    description:
      "El Broasteria – serves crispy broasted chicken and freshly prepared fast food. Enjoy burgers, wraps, sandwiches, and flavorful sides. Great taste, quick service, and quality ingredients in every bite.",
    image: "/images/portfolio-food.jpg",
    link: "https://elbroasteria.com/",
  },
  {
    title: "Services Cell Plus",
    description:
      "Services Cell Plus – Fast, affordable mobile and tablet repair specialists in Montreal, offering iPhone, Android, iPad screen and battery fixes, water damage repair, and quality new & refurbished laptops and accessories.",
    image: "/images/portfolio-cellplus.png",
    link: "https://servicescellplus.ca/",
  },
];

const marqueeText = "CODEXCONQUER CREATIVE DIGITAL COMPANY";

const stats = [
  { value: 98, label: "CLIENT SATISFACTION", sub: "( Trusted Partnerships )" },
  { value: 90, label: "OPTIMIZED SPEED", sub: "(Fast & Reliable )" },
  { value: 95, label: "DESIGN QUALITY", sub: "( Modern & Professional )" },
  { value: 92, label: "PROJECT SUCCESS RATE", sub: "( On - Time Delivery )" },
];

const galleryImages = [
  "/images/gallery-ins1.jpg",
  "/images/gallery-ins2.jpg",
  "/images/gallery-ins3.jpg",
  "/images/gallery-ins4.jpg",
  "/images/gallery-ins5.jpg",
];

const PortfolioPage = () => {
  return (
    <Layout>
      <PageBanner
        title="Portfolio"
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "Portfolio" }]}
        backgroundImage="/images/banner-services.jpg"
      />

      {/* Client Websites Section */}
      <ClientWebsitesSection />

      {/* Marquee Strip */}
      <MarqueeSection />

      {/* About / Growth Section */}
      <GrowthSection />

      {/* Gallery Strip */}
      <GalleryStrip />

      {/* CTA Banner */}
      <CTABanner />
    </Layout>
  );
};

/* ─── Client Websites ─── */
const ClientWebsitesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-5xl lg:text-6xl font-display font-extrabold text-[#0a0e1a] mb-20 tracking-tight uppercase"
          style={{ textRendering: "optimizeLegibility", WebkitFontSmoothing: "antialiased" }}
        >
          OUR CLIENT WEBSITES
        </motion.h2>

        {/* Projects */}
        <div className="space-y-32">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative"
    >
      {/* Decorative shape */}
      <img
        src="/images/portfolio-shape.png"
        alt=""
        className={`absolute w-40 opacity-20 pointer-events-none ${
          isEven ? "-left-10 -bottom-10" : "-right-10 -bottom-10"
        }`}
      />

      {/* Image */}
      <div className={!isEven ? "lg:order-2" : ""}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden shadow-xl group cursor-pointer"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-[300px] md:h-[420px] object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className={!isEven ? "lg:order-1" : ""}>
        {/* Dot decoration */}
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: 0.3, type: "spring" }}
          className="w-3 h-3 rounded-full bg-[hsl(var(--muted))] mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-xl lg:text-2xl font-display font-bold text-[#0a0e1a] leading-[1.6] mb-8"
          style={{ textRendering: "optimizeLegibility", WebkitFontSmoothing: "antialiased" }}
        >
          {project.description}
        </motion.p>

        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 bg-[hsl(0,78%,52%)] text-white px-8 py-3.5 rounded-lg font-semibold uppercase tracking-wider text-sm shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          LEARN MORE
          <ArrowUpRight size={16} />
        </motion.a>
      </div>
    </motion.div>
  );
};

/* ─── Marquee Section ─── */
const MarqueeSection = () => {
  return (
    <section className="py-8 bg-white overflow-hidden border-y border-[hsl(228,16%,90%)]">
      <div className="flex whitespace-nowrap animate-marquee">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="mx-8 text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-wider"
            style={{
              WebkitTextStroke: "2px hsl(0, 78%, 52%)",
              color: "transparent",
            }}
          >
            {marqueeText}
          </span>
        ))}
      </div>
    </section>
  );
};

/* ─── Growth / About Section ─── */
const GrowthSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left — Images + Text */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden"
            >
              <img
                src="/images/portfolio-about1.jpg"
                alt="Team member"
                className="w-full h-[300px] object-cover rounded-2xl"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-[#2a2f3d] text-base leading-[1.8] font-medium"
              style={{ textRendering: "optimizeLegibility" }}
            >
              We help businesses transform ideas into impactful digital
              experiences. Our focus is on clean design, strong functionality,
              and measurable results that support long-term growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <Link
                to="/contactus"
                className="inline-flex items-center gap-2 bg-[hsl(260,60%,55%)] text-white px-8 py-3.5 rounded-lg font-semibold uppercase tracking-wider text-sm hover:bg-[hsl(260,60%,48%)] transition-colors duration-300"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>

          {/* Center — Big Image */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <img
              src="/images/portfolio-about2.jpg"
              alt="Professional"
              className="w-full h-[450px] object-cover rounded-2xl"
            />
          </motion.div>

          {/* Right — Title + Stats */}
          <div className="lg:col-span-4">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-[#0a0e1a] leading-[1.15] mb-10"
              style={{ textRendering: "optimizeLegibility", WebkitFontSmoothing: "antialiased" }}
            >
              Driving Growth Through Digital Solutions
            </motion.h2>

            <div className="space-y-6">
              {stats.map((stat, i) => (
                <StatItem key={stat.label} stat={stat} index={i} inView={inView} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StatItem = ({
  stat,
  index,
  inView,
}: {
  stat: (typeof stats)[0];
  index: number;
  inView: boolean;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.15, duration: 0.6 }}
      className="flex items-center gap-4"
    >
      {/* Circular progress */}
      <div className="relative w-16 h-16 flex-shrink-0">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="hsl(228, 16%, 90%)"
            strokeWidth="4"
            fill="none"
          />
          <motion.circle
            cx="32"
            cy="32"
            r="28"
            stroke="hsl(260, 60%, 55%)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDasharray: "0 176" }}
            animate={
              inView
                ? { strokeDasharray: `${(stat.value / 100) * 176} 176` }
                : {}
            }
            transition={{ delay: 0.5 + index * 0.15, duration: 1.2, ease: "easeOut" }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-[hsl(260,60%,55%)]">
          {stat.value}%
        </span>
      </div>

      <div>
        <h4 className="text-sm font-extrabold text-[#0a0e1a] uppercase tracking-wider">
          {stat.label}
        </h4>
        <p className="text-xs text-[#5a6072] mt-0.5 font-medium">{stat.sub}</p>
      </div>
    </motion.div>
  );
};

/* ─── Gallery Strip ─── */
const GalleryStrip = () => {
  return (
    <section className="overflow-hidden">
      <div className="flex">
        {[...galleryImages, ...galleryImages].map((img, i) => (
          <motion.div
            key={i}
            className="flex-shrink-0 w-[280px] h-[200px] relative group overflow-hidden cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={img}
              alt={`Gallery ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-colors duration-300" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

/* ─── CTA Banner ─── */
const CTABanner = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 md:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, hsl(25, 85%, 45%) 0%, hsl(0, 70%, 50%) 40%, hsl(280, 50%, 55%) 70%, hsl(260, 40%, 60%) 100%)",
          }}
        >
          {/* Background image overlay */}
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/images/banner-services.jpg')",
            }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-10 md:py-14 gap-6">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-white"
            >
              Looking for a Design Partner?
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Link
                to="/contactus"
                className="inline-flex items-center gap-3 btn-gradient text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm shadow-xl hover:shadow-2xl transition-shadow duration-300 group"
              >
                GET STARTED
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioPage;
