import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../SectionHeading";

const services = [
  { title: "Digital Marketing", image: "/images/service-dm.png", desc: "Drive growth with targeted strategies" },
  { title: "Web Development", image: "/images/service-web.jpg", desc: "Build fast, responsive websites" },
  { title: "App Development", image: "/images/service-app.png", desc: "Powerful mobile applications" },
  { title: "UI/UX Design", image: "/images/service-uiux.png", desc: "User-centered design solutions" },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-28 section-alt overflow-hidden">
      <div className="container">
        <SectionHeading label="Our best services" title="Unlock Revenue Grow for Your Business" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-14"
        >
          <Link
            to="/services"
            className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-8 pr-4 py-3.5 rounded-full font-semibold text-base hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
          >
            GET STARTED
            <span className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
              <ArrowRight size={18} />
            </span>
          </Link>
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -12, transition: { duration: 0.3, ease: "easeOut" } }}
            >
              <Link
                to="/services"
                className="group block rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 h-full"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300 mb-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-foreground/50 group-hover:text-foreground/70 transition-colors">{service.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
