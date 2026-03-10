import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../SectionHeading";

const projects = [
  {
    title: "Services Cellplus",
    image: "/images/portfolio-cellplus.png",
    tags: ["Brand Strategy", "Social Media", "Google Maps"],
  },
  {
    title: "Visa Direct",
    image: "/images/portfolio-visa.jpg",
    tags: ["Social Media Marketing"],
  },
  {
    title: "EL-Broasteria",
    image: "/images/portfolio-food.jpg",
    tags: ["UI/UX Design", "Website Design", "Social Media Marketing"],
  },
  {
    title: "Mobile Application Design",
    image: "/images/portfolio-mobile.jpg",
    tags: ["App Development"],
  },
];

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-28 section-alt">
      <div className="container">
        {/* "Our Best Projects" subtitle */}
        <motion.h3
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-xl md:text-2xl font-display font-bold text-foreground/80 mb-4"
        >
          Our Best Projects
        </motion.h3>
        <SectionHeading label="Our Projects" title="Explore Our Best Recently Completed Projects" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60, scale: 0.92 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10">
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-all duration-500 flex items-center justify-center">
                    <motion.div
                      className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500"
                    >
                      <ArrowUpRight size={22} />
                    </motion.div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-muted text-muted-foreground px-3 py-1.5 rounded-full hover:bg-primary/10 hover:text-primary transition-all duration-300 cursor-pointer"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-14"
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 border-2 border-primary text-primary px-7 py-3 rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
          >
            Learn More
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
