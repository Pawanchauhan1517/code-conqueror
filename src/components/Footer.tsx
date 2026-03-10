import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/share/1AZMKNj8KF/", label: "Facebook" },
  { icon: Twitter, href: "https://x.com/CodexConquer", label: "Twitter" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/codexconquer/", label: "Linkedin" },
  { icon: Instagram, href: "https://www.instagram.com/codexconquer/", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/@codexquestmedia", label: "YouTube" },
];

const serviceLinks = [
  "Digital Marketing",
  "Web Development",
  "App Development",
  "UI/UX Design",
  "Online Courses",
];

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About us", path: "/about" },
  { label: "Contact Us", path: "/contactus" },
  { label: "Terms & Conditions", path: "/about" },
  { label: "Privacy Policy", path: "/about" },
  { label: "FAQs", path: "/about" },
];

const trendingIcons = [
  { src: "/images/trend-ic8.png", bg: "hsl(0 70% 45%)" },
  { src: "/images/trend-ic9.png", bg: "hsl(15 80% 50%)" },
  { src: "/images/trend-ic10.png", bg: "hsl(35 90% 50%)" },
  { src: "/images/trend-ic11.png", bg: "hsl(185 70% 50%)" },
];

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(228 28% 12%) 0%, hsl(228 30% 8%) 100%)" }}>
      <div className="container relative z-10 pt-16 pb-0">
        {/* Main footer grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14"
        >
          {/* Column 1: Brand */}
          <motion.div variants={fadeUp}>
            <div className="flex flex-col items-start mb-4">
              <img
                src="/images/logo.png"
                alt="CodeXConquer"
                className="h-20 w-20 rounded-full mb-4 opacity-40 grayscale"
              />
              <h3 className="text-lg font-display font-bold text-foreground mb-3">CodeXConquer</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-[1.8]">
              Innovation meets strategy, and technology empowers businesses. We are a trusted technology solutions provider, committed to delivering exceptional services.
            </p>
          </motion.div>

          {/* Column 2: Services */}
          <motion.div variants={fadeUp}>
            <h4 className="text-base font-bold text-foreground mb-6 uppercase tracking-[0.15em]">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Quick Links */}
          <motion.div variants={fadeUp}>
            <h4 className="text-base font-bold text-foreground mb-6 uppercase tracking-[0.15em]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.path}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Subscribe + Trending Services */}
          <motion.div variants={fadeUp}>
            <h4 className="text-base font-bold text-foreground mb-4 uppercase tracking-[0.15em]">
              Subscribe
            </h4>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Stay updated with the latest news, insights, and updates from CodexConquer.
            </p>

            <h4 className="text-base font-bold text-foreground mb-4 uppercase tracking-[0.15em]">
              Trending Services
            </h4>
            <div className="flex items-center gap-3">
              {trendingIcons.map((icon, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, y: -3 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link
                    to="/services"
                    className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300"
                    style={{ backgroundColor: icon.bg }}
                  >
                    <img src={icon.src} alt="" className="w-8 h-8 object-contain brightness-0 invert" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Social Links Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border-t border-border/20 py-5"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {socialLinks.map(({ icon: Icon, href, label }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-muted-foreground hover:text-primary transition-colors duration-300"
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
              >
                <Icon size={16} />
                <span className="text-sm font-semibold">{label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
