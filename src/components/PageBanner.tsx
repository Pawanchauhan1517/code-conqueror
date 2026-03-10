import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronsRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  breadcrumbs: { label: string; path?: string }[];
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
}

const PageBanner = ({ title, breadcrumbs, subtitle, description, backgroundImage }: PageBannerProps) => {
  return (
    <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
      {backgroundImage && (
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0"
        >
          <img src={backgroundImage} alt="" className="w-full h-full object-cover" />
        </motion.div>
      )}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />

      {/* Decorative shapes */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-64 h-64 border border-primary/5 rotate-45"
        initial={{ opacity: 0, scale: 0.5, rotate: 30 }}
        animate={{ opacity: 1, scale: 1, rotate: 45 }}
        transition={{ duration: 1.2, delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/3 w-48 h-48 border border-primary/5 rotate-12"
        initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
        animate={{ opacity: 1, scale: 1, rotate: 12 }}
        transition={{ duration: 1.2, delay: 0.7 }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground mb-6"
          style={{ letterSpacing: "0.02em" }}
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex items-center justify-center gap-2 bg-muted/40 backdrop-blur-md px-6 py-2.5 rounded-full mx-auto w-fit mb-6 border border-border/30"
        >
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <ChevronsRight size={14} className="text-primary" />}
              {crumb.path ? (
                <Link to={crumb.path} className="text-foreground hover:text-primary transition-colors duration-300 text-sm font-medium">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-muted-foreground text-sm">{crumb.label}</span>
              )}
            </span>
          ))}
        </motion.div>

        {subtitle && (
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4 italic"
          >
            {subtitle}
          </motion.h2>
        )}

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
          >
            {description}
          </motion.p>
        )}

        {subtitle && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8"
          >
            <Link
              to="/contactus"
              className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-8 pr-3 py-3 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-all hover:scale-105 shadow-xl shadow-primary/20"
            >
              Get in Touch
              <span className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
                <ChevronsRight size={16} />
              </span>
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PageBanner;
