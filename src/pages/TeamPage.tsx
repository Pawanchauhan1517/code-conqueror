import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Instagram } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const teamMembers = [
  {
    name: "Ali Ahmed Siddiq",
    role: "Web Developer",
    image: "/images/team-ali.jpg",
  },
  {
    name: "Priyanshu Sarogi",
    role: "Video Editor",
    image: "/images/team-priyanshu.jpg",
  },
];

const galleryImages = [
  "/images/gallery-5.jpg",
  "/images/gallery-4.jpg",
  "/images/gallery-3.jpg",
  "/images/gallery-2.jpg",
  "/images/gallery-1.jpg",
];

const TeamPage = () => {
  const teamRef = useRef(null);
  const ctaRef = useRef(null);
  const teamInView = useInView(teamRef, { once: true, margin: "-80px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  return (
    <Layout>
      <PageBanner
        title="Team"
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "Team" }]}
        backgroundImage="/images/banner-about.jpg"
      />

      {/* ═══════════════════════════════════════════
          Team Members Section
          ═══════════════════════════════════════════ */}
      <section ref={teamRef} className="py-28 bg-background relative overflow-hidden">
        <div className="container">
          {/* Section heading */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={teamInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex items-center justify-center gap-2 mb-4"
            >
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="text-primary text-lg"
              >
                ✦
              </motion.span>
              <span className="text-sm font-semibold text-primary uppercase tracking-[0.25em]">
                Meet the Expert People
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40, rotateX: -80 }}
              animate={teamInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground"
              style={{ perspective: "400px" }}
            >
              Expert <span className="italic text-foreground/70">&</span> Professional
            </motion.h2>
          </div>

          {/* Team cards - 2 columns centered like reference */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-4xl mx-auto">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 60 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.3 + i * 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-center group"
              >
                {/* Image with decorative shapes */}
                <div className="relative inline-block mb-8">
                  {/* Decorative shape 1 - top left */}
                  <motion.img
                    src="/images/team-shape1.png"
                    alt=""
                    className="absolute -top-4 -left-4 w-20 h-20 z-0 pointer-events-none opacity-60"
                    animate={teamInView ? {
                      y: [0, -8, 0],
                      rotate: [0, 5, 0],
                    } : {}}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                  />
                  {/* Decorative shape 2 - bottom right */}
                  <motion.img
                    src="/images/team-shape2.png"
                    alt=""
                    className="absolute -bottom-4 -right-4 w-16 h-16 z-0 pointer-events-none opacity-60"
                    animate={teamInView ? {
                      y: [0, 8, 0],
                      rotate: [0, -5, 0],
                    } : {}}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 + i * 0.5 }}
                  />

                  {/* Main image */}
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-primary/10"
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Hover overlay with gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                </div>

                {/* Name and role */}
                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  animate={teamInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.15 }}
                  className="text-2xl font-display font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300"
                >
                  {member.name}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={teamInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 + i * 0.15 }}
                  className="text-accent font-medium text-sm mb-5"
                >
                  {member.role}
                </motion.p>

              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          Instagram Gallery Slider
          ═══════════════════════════════════════════ */}
      <GallerySlider images={galleryImages} />

      {/* ═══════════════════════════════════════════
          CTA - Looking for a Design Partner?
          ═══════════════════════════════════════════ */}
      <section ref={ctaRef} className="py-24 section-alt relative overflow-hidden">
        <motion.div
          className="absolute top-8 left-8 w-28 h-28 rounded-full border border-primary/10"
          animate={{ scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-8 right-8 w-40 h-40 rounded-full border border-primary/5"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
        />

        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 35, letterSpacing: "0em" }}
              animate={ctaInView ? { opacity: 1, y: 0, letterSpacing: "0.04em" } : {}}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-[1.1]"
            >
              Looking for a Design Partner?
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={ctaInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex-shrink-0"
            >
              <Link
                to="/contactus"
                className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-8 pr-3 py-3.5 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-all hover:scale-105 shadow-xl shadow-primary/25"
              >
                GET STARTED
                <span className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

/* ═══════════════════════════════════════════
   Gallery Slider Component
   ═══════════════════════════════════════════ */
const GallerySlider = ({ images }: { images: string[] }) => {
  const [offset, setOffset] = useState(0);
  const duplicated = [...images, ...images, ...images];

  useEffect(() => {
    const speed = 0.5;
    let raf: number;
    const animate = () => {
      setOffset((prev) => {
        const next = prev + speed;
        const singleSetWidth = images.length * 280;
        return next >= singleSetWidth ? next - singleSetWidth : next;
      });
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [images.length]);

  return (
    <section className="py-0 overflow-hidden bg-background">
      <div
        className="flex gap-0"
        style={{ transform: `translateX(-${offset}px)`, willChange: "transform" }}
      >
        {duplicated.map((img, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[280px] h-[200px] relative group overflow-hidden"
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-colors duration-300 flex items-center justify-center">
              <motion.span
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                className="text-primary-foreground text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <Instagram size={28} />
              </motion.span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamPage;
