import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Standard pack",
    price: "4,999/-",
    period: "Per month",
    features: [
      "2 Social Media Platforms",
      "12-15 Posts and 5-7 Reels Per Month",
      "2 Active Ad Campaigns/Based on Client Requirements",
      "Weekly Performance Reports",
      "Priority Support",
      "SEO Setup",
    ],
    featured: false,
  },
  {
    name: "Premium Pack",
    price: "Customised Prices*",
    period: "One Time Payment",
    features: [
      "Up to 15 Pages",
      "CMS (WordPress) Integration",
      "Advanced SEO & Analytics",
      "E-commerce Ready (Basic)",
      "6 Months Support",
    ],
    featured: true,
  },
];

const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-28 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Description */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="text-xs font-semibold text-primary uppercase tracking-[0.25em]">
                OUR PRICING PLAN
              </span>
              <span className="w-12 h-[2px] bg-primary" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-8 leading-[1.15]"
              style={{ letterSpacing: "0.02em" }}
            >
              We Will Offer Best Price for Your Business!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground mb-3 leading-relaxed"
            >
              Flexible pricing packages designed to suit businesses of all sizes and goals.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted-foreground mb-10 leading-relaxed"
            >
              We offer the best price tailored to your business needs, ensuring maximum value, transparency, and results without compromising on quality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link
                to="/services"
                className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-8 pr-4 py-3.5 rounded-full font-semibold text-base hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/20"
              >
                GET STARTED
                <span className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 group-hover:rotate-45 transition-all duration-300">
                  <ArrowRight size={18} />
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right: Pricing Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.3 },
                }}
                className={`rounded-2xl p-7 border transition-all duration-300 ${
                  plan.featured
                    ? "bg-primary/10 border-primary/30 hover:border-primary hover:shadow-2xl hover:shadow-primary/15"
                    : "bg-card border-border hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
                }`}
              >
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em]">{plan.name}</span>
                <div className="mt-5 mb-2">
                  <span className="text-3xl font-display font-bold text-foreground">{plan.price}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-7">{plan.period}</p>
                <ul className="space-y-3.5 mb-7">
                  {plan.features.map((f, j) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.18 + j * 0.05 }}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      {f}
                    </motion.li>
                  ))}
                </ul>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/services"
                    className="block w-full text-center border-2 border-primary text-primary py-3 rounded-full text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    GET STARTED
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
