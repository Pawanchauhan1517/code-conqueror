import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import { motion, useInView, useAnimation } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, MessageSquare, Search, ArrowUpRight, Phone, CheckCircle2, Instagram, ArrowRight, User } from "lucide-react";
import { useRef, useState, useEffect } from "react";

/* ─── Animation Variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -25 },
  visible: (i: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: i * 0.05, ease: "easeOut" as const },
  }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: i * 0.06, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

/* ─── Data ─── */
const blogTips = [
  { title: "Set Clear, Specific Goals", text: "Use SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound) so your team knows exactly what to aim for." },
  { title: "Develop a Strategic Plan", text: "Break down big goals into actionable steps with timelines, responsibilities, and measurable outcomes." },
  { title: "Focus on Customer Needs", text: "Understand your customers' pain points and deliver solutions that add real value, driving growth and loyalty." },
  { title: "Track Key Performance Indicators (KPIs)", text: "Regularly measure progress with KPIs related to revenue, sales, customer satisfaction, and operational efficiency." },
  { title: "Improve Operational Efficiency", text: "Streamline processes, reduce waste, and automate repetitive tasks to save time and resources." },
  { title: "Invest in Marketing and Branding", text: "Promote your business strategically to increase visibility, attract customers, and grow market share." },
  { title: "Build a Strong Team", text: "Hire skilled people, provide training, and encourage collaboration to drive performance." },
  { title: "Adapt to Market Changes", text: "Stay flexible, monitor industry trends, and pivot strategies when needed to stay competitive." },
  { title: "Manage Finances Wisely", text: "Keep a close eye on cash flow, control expenses, and allocate resources to areas that drive growth." },
  { title: "Encourage Innovation", text: "Continuously explore new products, services, or methods to stay ahead and create new opportunities." },
];

const strategyChecklist = [
  "Vision & Goal Alignment",
  "Market Research & Analysis",
  "Customer-Centric Approach",
  "Data-Driven Decision Making",
  "Operational Efficiency & Automation",
  "Marketing & Brand Strategy",
  "Strategic Partnerships & Networking",
];

const sidebarServices = [
  "3D Animation",
  "Branding & Art",
  "Branding & Illustration",
  "Digital Marketing",
  "Design & Development",
  "Uncategorized",
  "Web Development",
];

const recentPosts = [
  { title: "Hello world!", date: "December 1, 2025", image: "" },
  { title: "10 Ways to Achieve your business goal", date: "July 9, 2023", image: "/images/blog-post-main.jpg" },
  { title: "Necessity may give us best virtual court", date: "July 9, 2023", image: "/images/blog-recent-1.jpg" },
  { title: "Top crypto exchange influencers in china", date: "July 9, 2023", image: "/images/blog-recent-2.jpg" },
];

const sidebarTags = ["Analytics", "Consulting", "Endless", "Reliable", "support", "Unique Technologies"];

const galleryImages = [
  "/images/gallery-ins1.jpg",
  "/images/gallery-ins2.jpg",
  "/images/gallery-ins3.jpg",
  "/images/gallery-ins4.jpg",
  "/images/gallery-ins5.jpg",
];

/* ─── Shared styles ─── */
const heading = "font-display font-extrabold text-[#0a0f1a] leading-[1.2]";
const body = "text-[#3d4555] leading-[1.9] text-[16px] font-body tracking-[0.01em]";
const accent = "hsl(260, 60%, 55%)";
const inputBase = "w-full px-5 py-4 bg-[#f9fafb] rounded-lg text-[15px] text-[#0a0f1a] placeholder:text-[#9ca3af] outline-none border border-[#e5e7eb] focus:border-[hsl(260,60%,55%)]/40 focus:ring-2 focus:ring-[hsl(260,60%,55%)]/10 transition-all duration-300 font-body";
const textSmooth: React.CSSProperties = { WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale", textRendering: "optimizeLegibility" };

/* ─── Main Page ─── */
const BlogPostPage = () => {
  return (
    <Layout>
      <PageBanner
        title="News & Blog"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "10 Ways to Achieve your business goal" },
        ]}
        backgroundImage="/images/banner-blog.jpg"
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-8">
              <ArticleContent />
            </div>
            <div className="lg:col-span-4">
              <Sidebar />
            </div>
          </div>
        </div>
      </section>

      <GalleryStrip />
      <CTABanner />
    </Layout>
  );
};

/* ─── Article Content ─── */
const ArticleContent = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="space-y-0"
    >
      {/* Featured Image Card */}
      <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden mb-2 shadow-lg border border-[#e5e7eb]">
        <div className="relative">
          <img
            src="/images/blog-post-main.jpg"
            alt="10 Ways to Achieve your business goal"
            className="w-full h-auto object-cover"
          />
          {/* Author badge overlay */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-md">
            <div className="w-7 h-7 rounded-full bg-[#d1d5db] flex items-center justify-center">
              <User size={14} className="text-[#6b7280]" />
            </div>
            <span className="text-xs font-semibold text-[hsl(260,60%,55%)] uppercase tracking-wide font-body">
              BY: CODEXCONQUER@GMAIL.COM
            </span>
          </div>
        </div>
      </motion.div>

      {/* Meta */}
      <motion.div variants={fadeUp} custom={1} className="flex items-center gap-6 mb-6 pt-5">
        <span className="flex items-center gap-2 text-[15px] text-[#0a0f1a] font-body font-medium" style={textSmooth}>
          <Calendar size={15} className="text-[hsl(260,60%,55%)]" />
          March 6, 2026
        </span>
        <span className="flex items-center gap-2 text-[15px] text-[#0a0f1a] font-body font-medium" style={textSmooth}>
          <MessageSquare size={15} className="text-[hsl(260,60%,55%)]" />
          Comments (0)
        </span>
      </motion.div>

      {/* Title */}
      <motion.h2
        variants={fadeUp}
        custom={2}
        className={`text-[1.75rem] md:text-[2.2rem] lg:text-[2.6rem] ${heading} mb-8`}
        style={textSmooth}
      >
        10 Ways to Achieve your business goal
      </motion.h2>

      {/* Tips List */}
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-5 mb-14">
        {blogTips.map((tip, i) => (
          <motion.div
            key={tip.title}
            variants={fadeLeft}
            custom={i}
            className="flex gap-3.5 items-start group"
          >
            <CheckCircle2
              size={20}
              className="flex-shrink-0 mt-0.5 text-[hsl(260,60%,55%)] group-hover:scale-110 transition-transform duration-300"
            />
            <p className={body} style={textSmooth}>
              <strong className="text-[#0a0f1a] font-bold font-display text-[17px]">{tip.title}</strong>
              <span className="text-[#9ca3af]"> – </span>{tip.text}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Ultimate Business Strategy Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="mb-12"
      >
        <motion.h3
          variants={fadeUp}
          className={`text-[1.4rem] md:text-[1.7rem] ${heading} mb-5`}
          style={textSmooth}
        >
          Ultimate Business Strategy Solution
        </motion.h3>
        <motion.p variants={fadeUp} custom={1} className={`${body} mb-8`} style={textSmooth}>
          The ultimate business strategy combines a clear vision, customer focus, and data-driven decisions to drive growth. By understanding the market, innovating products, streamlining operations, and building a strong brand, businesses can stay competitive. Strategic partnerships, smart financial planning, and risk management ensure stability, while a culture of continuous learning and improvement keeps the organization adaptable. Integrating these elements creates a focused, resilient strategy that achieves goals efficiently.
        </motion.p>

        {/* Checklist + Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-8">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3.5">
            {strategyChecklist.map((item, i) => (
              <motion.div
                key={item}
                variants={fadeLeft}
                custom={i}
                className="flex items-center gap-3 group"
              >
                <CheckCircle2
                  size={18}
                  className="text-[hsl(260,60%,55%)] group-hover:scale-110 transition-transform duration-300"
                />
                <span className="text-[#3d4555] text-[16px] font-medium font-body group-hover:text-[#0a0f1a] transition-colors duration-300" style={textSmooth}>
                  {item}
                </span>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            variants={fadeUp}
            custom={2}
            className="rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-500"
          >
            <img
              src="/images/blog-post-inline.jpg"
              alt="Business strategy"
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>

        <motion.p
          variants={fadeUp}
          custom={3}
          className={`${body} p-7 bg-[#f9fafb] rounded-xl border border-[#e5e7eb] italic`}
          style={textSmooth}
        >
          The ultimate business strategy focuses on clear goals, customer needs, and data-driven decisions. By innovating, optimizing operations, building a strong brand, and managing risks, businesses stay competitive and grow. Continuous learning ensures long-term success.
        </motion.p>
      </motion.div>

      {/* Tags & Share */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 py-7 border-y border-[#e5e7eb] mb-10"
      >
        <div className="flex items-center gap-3 flex-wrap">
          <span className={`${heading} text-lg`}>Tags:</span>
          <div className="flex gap-2">
            {["support", "Unique Technologies"].map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 border border-[#e5e7eb] rounded-full text-sm text-[#4b5563] font-body font-medium hover:bg-[hsl(260,60%,55%)] hover:text-white hover:border-[hsl(260,60%,55%)] transition-all duration-300 cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`${heading} text-lg`}>Share:</span>
          <div className="flex gap-4 text-[#4b5563]">
            {["Facebook", "Twitter", "Linkedin", "Pinterest"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-sm font-body font-medium hover:text-[hsl(260,60%,55%)] transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[hsl(260,60%,55%)] hover:after:w-full after:transition-all after:duration-300"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Author Box */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="bg-[#f3f4f6] rounded-2xl p-8 flex items-center gap-6 mb-12 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-[#d1d5db]/30 -mt-6 -mr-6" />
        <div className="w-28 h-28 rounded-full bg-[#d1d5db] flex items-center justify-center flex-shrink-0 ring-4 ring-white shadow-md">
          <User size={44} className="text-white" />
        </div>
        <div>
          <h4 className={`${heading} text-xl`} style={textSmooth}>
            codexconquer@gmail.com
          </h4>
        </div>
      </motion.div>

      {/* Comment Form */}
      <CommentForm />
    </motion.article>
  );
};

/* ─── Comment Form ─── */
const CommentForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", website: "", comment: "" });

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      className="border border-[#e5e7eb] rounded-2xl p-8 md:p-10"
    >
      <h3 className={`text-[1.6rem] ${heading} mb-2`} style={textSmooth}>
        Leave a comment
      </h3>
      <p className="text-[15px] text-[#6b7280] font-body mb-8" style={textSmooth}>
        Your email address will not be published. Required fields are marked{" "}
        <span className="text-[hsl(0,78%,52%)]">*</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={inputBase}
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={inputBase}
        />
      </div>
      <input
        type="text"
        placeholder="Website"
        value={formData.website}
        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        className={`${inputBase} mb-4`}
      />
      <textarea
        placeholder="Comment"
        rows={6}
        value={formData.comment}
        onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
        className={`${inputBase} resize-y mb-8`}
      />
      <motion.button
        whileHover={{ scale: 1.04, boxShadow: "0 8px 25px hsla(260, 60%, 55%, 0.3)" }}
        whileTap={{ scale: 0.97 }}
        className="bg-[hsl(260,60%,55%)] text-white px-10 py-4 rounded-lg font-bold uppercase tracking-[0.1em] text-sm hover:bg-[hsl(260,60%,48%)] transition-colors duration-300 shadow-lg font-body"
      >
        POST COMMENT
      </motion.button>
    </motion.div>
  );
};

/* ─── Sidebar ─── */
const Sidebar = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.aside
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="space-y-8 sticky top-24"
    >
      {/* Search */}
      <motion.div variants={fadeRight} className="flex items-stretch rounded-xl overflow-hidden border border-[#e5e7eb] shadow-sm">
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 px-5 py-3.5 text-sm text-[#111827] placeholder:text-[#9ca3af] outline-none bg-white font-body"
        />
        <button className="bg-[hsl(260,60%,55%)] text-white px-6 flex items-center justify-center hover:bg-[hsl(260,60%,48%)] transition-colors duration-300">
          <Search size={18} />
        </button>
      </motion.div>

      {/* Main Services */}
      <motion.div variants={fadeRight} custom={1} className="border border-[#e5e7eb] rounded-2xl p-6">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-1 h-6 bg-[hsl(260,60%,55%)] rounded-full" />
          <h3 className={`${heading} text-lg`}>Main Services</h3>
        </div>
        <div className="space-y-2.5">
          {sidebarServices.map((service, i) => (
            <motion.div
              key={service}
              variants={fadeRight}
              custom={i + 2}
              className="flex items-center justify-between px-4 py-3.5 rounded-xl border-l-4 border-[hsl(260,60%,55%)]/15 hover:border-[hsl(260,60%,55%)] hover:bg-[hsl(260,60%,55%)]/5 transition-all duration-300 cursor-pointer group"
            >
              <span className="text-sm font-semibold text-[#374151] font-body group-hover:text-[hsl(260,60%,55%)] transition-colors duration-300">
                {service}
              </span>
              <div className="w-9 h-9 rounded-full bg-[hsl(260,60%,55%)]/10 flex items-center justify-center group-hover:bg-[hsl(260,60%,55%)] group-hover:rotate-45 transition-all duration-300 shadow-sm">
                <ArrowUpRight size={14} className="text-[hsl(260,60%,55%)] group-hover:text-white transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Posts */}
      <motion.div variants={fadeRight} custom={3} className="border border-[#e5e7eb] rounded-2xl p-6">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-1 h-6 bg-[hsl(260,60%,55%)] rounded-full" />
          <h3 className={`${heading} text-lg`}>Recent Post</h3>
        </div>
        <div className="space-y-5">
          {recentPosts.map((post, i) => (
            <motion.div
              key={post.title + i}
              variants={fadeRight}
              custom={i + 4}
              className="flex items-center gap-4 group cursor-pointer"
            >
              {post.image ? (
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-[70px] h-[70px] rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-sm"
                />
              ) : (
                <div className="w-[70px] h-[70px] rounded-xl bg-[#f3f4f6] flex-shrink-0" />
              )}
              <div>
                <p className="text-xs text-[hsl(260,60%,55%)] font-semibold mb-1 font-body tracking-wide">
                  {post.date}
                </p>
                <h4 className="text-sm font-bold text-[#111827] font-display group-hover:text-[hsl(260,60%,55%)] transition-colors duration-300 leading-snug">
                  {post.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Tags */}
      <motion.div variants={fadeRight} custom={5} className="border border-[#e5e7eb] rounded-2xl p-6">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-1 h-6 bg-[hsl(260,60%,55%)] rounded-full" />
          <h3 className={`${heading} text-lg`}>Tags</h3>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {sidebarTags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 border border-[#e5e7eb] rounded-full text-sm text-[#4b5563] font-body font-medium hover:bg-[hsl(260,60%,55%)] hover:text-white hover:border-[hsl(260,60%,55%)] transition-all duration-300 cursor-pointer hover:shadow-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Phone CTA Card */}
      <motion.div
        variants={fadeRight}
        custom={6}
        className="relative rounded-2xl overflow-hidden group"
      >
        <div className="absolute inset-0 bg-[#111827]/85 group-hover:bg-[#111827]/90 transition-colors duration-500" />
        <img
          src="/images/blog-post-main.jpg"
          alt=""
          className="w-full h-[300px] object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 rounded-full border-2 border-[hsl(0,78%,52%)] flex items-center justify-center mb-5 bg-[hsl(0,78%,52%)]/10"
          >
            <Phone size={24} className="text-[hsl(0,78%,52%)]" />
          </motion.div>
          <h3
            className="text-2xl md:text-[2rem] font-display font-extrabold text-white mb-3 tracking-wider"
            style={textSmooth}
          >
            +215 5747 6654
          </h3>
          <p className="text-white/60 text-sm leading-relaxed font-body">
            Monday – Friday: 7:00 am<br />
            -8:00 pm 24/7 Emergency<br />
            Service
          </p>
        </div>
      </motion.div>
    </motion.aside>
  );
};

/* ─── Gallery Strip ─── */
const GalleryStrip = () => {
  return (
    <section className="overflow-hidden">
      <div className="flex animate-marquee" style={{ animationDuration: "30s" }}>
        {[...galleryImages, ...galleryImages, ...galleryImages].map((img, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[220px] md:w-[280px] h-[180px] md:h-[200px] relative group overflow-hidden cursor-pointer"
          >
            <img
              src={img}
              alt={`Gallery ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-[hsl(260,60%,55%)]/0 group-hover:bg-[hsl(260,60%,55%)]/40 transition-colors duration-500 flex items-center justify-center">
              <Instagram
                size={28}
                className="text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500"
              />
            </div>
          </div>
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
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl overflow-hidden group"
          style={{
            background:
              "linear-gradient(135deg, hsl(25, 85%, 45%) 0%, hsl(0, 70%, 50%) 40%, hsl(280, 50%, 55%) 70%, hsl(260, 40%, 60%) 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000"
            style={{ backgroundImage: "url('/images/banner-services.jpg')" }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-12 md:py-16 gap-6">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-2xl md:text-3xl lg:text-4xl font-display font-extrabold text-white"
              style={{ WebkitFontSmoothing: "antialiased" }}
            >
              Looking for a Design Partner?
            </motion.h3>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Link
                to="/contactus"
                className="inline-flex items-center gap-3 btn-gradient text-white px-10 py-4 rounded-full font-bold uppercase tracking-[0.1em] text-sm shadow-xl hover:shadow-2xl transition-all duration-500 group/btn"
              >
                GET STARTED
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:bg-white/30 transition-colors"
                >
                  <ArrowRight size={16} />
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogPostPage;
