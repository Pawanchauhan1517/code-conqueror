import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Clock, ArrowRight, Calendar } from "lucide-react";

const jobs = [
  { title: "Graphic Designer", path: "/career/graphic-designer", location: "Remote", type: "Full Time", date: "December 1, 2025", image: "/images/career-graphic.jpg" },
  { title: "Video Editor", path: "/career/video-editor", location: "Remote", type: "Full Time", date: "December 5, 2025", image: "/images/career-video.jpg" },
  { title: "UI/UX Designer", path: "/career/ui-ux-designer", location: "Remote", type: "Full Time", date: "December 8, 2025", image: "/images/career-uiux.jpg" },
  { title: "Full-Stack Developer", path: "/career/fullstack-developer", location: "Remote", type: "Full Time", date: "December 15, 2025", image: "/images/career-fullstack.jpg" },
  { title: "WordPress Developer", path: "/career/wordpress-developer", location: "Remote", type: "Internship", date: "December 20, 2025", image: "/images/career-wordpress.jpg" },
];

const CareerPage = () => {
  return (
    <Layout>
      <PageBanner
        title="Career"
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "Career" }]}
        subtitle="Design Your Future With Us"
        description="Join our creative team and help shape the visual landscape of tomorrow. We are looking for talented designers who are passionate about creating exceptional experiences."
        backgroundImage="/images/banner-about.jpg"
      />

      <section className="py-6 bg-background border-b border-border/30">
        <div className="container text-center">
          <motion.a
            href="#roles"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-all"
          >
            Explore Opportunities
          </motion.a>
        </div>
      </section>

      <section id="roles" className="py-28 bg-background">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-12"
          >
            <span className="text-xs font-semibold text-primary uppercase tracking-[0.25em]">OPEN POSITIONS</span>
            <span className="w-12 h-[2px] bg-primary" />
          </motion.div>

          <div className="space-y-5 max-w-5xl">
            {jobs.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
              >
                <div className="flex flex-col sm:flex-row bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-colors group">
                  <div className="sm:w-40 md:w-48 flex-shrink-0 overflow-hidden">
                    <img
                      src={job.image}
                      alt={job.title}
                      className="w-full h-full object-cover sm:h-40 md:h-full group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex-1 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin size={12} className="text-accent" /> {job.location}</span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground"><Calendar size={12} className="text-accent" /> {job.date}</span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock size={12} className="text-accent" /> {job.type}</span>
                      </div>
                    </div>
                    <Link
                      to={job.path}
                      className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-all flex-shrink-0 uppercase tracking-wide hover:scale-105"
                    >
                      View Job
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 section-alt">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 leading-[1.1]">
              Don't see the right role?
            </h2>
            <p className="text-muted-foreground mb-10 max-w-lg mx-auto leading-relaxed">
              We're always looking for exceptional talent. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <Link
              to="/contactus"
              className="group inline-flex items-center gap-3 btn-gradient text-primary-foreground pl-8 pr-3 py-3.5 rounded-full font-semibold uppercase tracking-wider hover:opacity-90 transition-all hover:scale-105 shadow-xl shadow-primary/20"
            >
              Contact Us
              <span className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 transition-colors">
                <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default CareerPage;
