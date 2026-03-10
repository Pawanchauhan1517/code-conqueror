import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, MessageSquare, ArrowUpRight, Search, Phone, Instagram, ArrowRight, User } from "lucide-react";
import { useRef, useState } from "react";

/* ─── Animation Variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: (i: number = 0) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.65, delay: i * 0.07, ease: "easeOut" as const },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: (i: number = 0) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i: number = 0) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── Data ─── */
const blogPosts = [
  {
    title: "Hello world!",
    excerpt: "Welcome to WordPress. This is your first post. Edit or delete it, then start writing!",
    slug: "/blog/hello-world",
    date: "March 6, 2026",
    image: "/images/blog-hello.jpg",
    comments: 1,
  },
  {
    title: "10 Ways to Achieve your business goal",
    excerpt: "No matter how big your company is, as you expand and reach new highs you'll want an agency to have your back. One with a process that has proven itself over and over again.",
    slug: "/blog/10-ways-to-achieve-your-business-goal",
    date: "March 6, 2026",
    image: "/images/blog-post-main.jpg",
    comments: 0,
  },
  {
    title: "Necessity may give us best virtual court",
    excerpt: "No matter how big your company is, as you expand and reach new highs you'll want an agency to have your back. One with a process that has proven itself over and over again.",
    slug: "/blog/necessity-may-give-us-best-virtual-court",
    date: "March 6, 2026",
    image: "/images/blog-necessity.jpg",
    comments: 0,
  },
  {
    title: "Top crypto exchange influencers in china",
    excerpt: "No matter how big your company is, as you expand and reach new highs you'll want an agency to have your back. One with a process that has proven itself over and over again.",
    slug: "/blog/top-crypto-exchange-influencers",
    date: "March 6, 2026",
    image: "/images/blog-crypto.jpg",
    comments: 0,
  },
  {
    title: "Revenue Growth for Your Business",
    excerpt: "No matter how big your company is, as you expand and reach new highs you'll want an agency to have your back. One with a process that has proven itself over and over again.",
    slug: "/blog/revenue-growth-for-your-business",
    date: "March 6, 2026",
    image: "/images/blog-revenue.jpg",
    comments: 0,
  },
  {
    title: "Working Together, ideas Come to Life",
    excerpt: "Working together creates the space where ideas grow and turn into meaningful results. Collaboration brings different perspectives, strengthens creativity, and helps teams solve problems more effectively. When people align their skills and vision, ideas move beyond concepts and become impactful outcomes that drive progress and success.",
    slug: "/blog/working-together-ideas-come-to-life",
    date: "March 6, 2026",
    image: "/images/blog-working.jpg",
    comments: 0,
  },
];

const recentPostsList = [
  { title: "Hello world!", slug: "/blog/hello-world" },
  { title: "10 Ways to Achieve your business goal", slug: "/blog/10-ways-to-achieve-your-business-goal" },
  { title: "Necessity may give us best virtual court", slug: "/blog/necessity-may-give-us-best-virtual-court" },
  { title: "Top crypto exchange influencers in china", slug: "/blog/top-crypto-exchange-influencers" },
  { title: "Revenue Growth for Your Business", slug: "/blog/revenue-growth-for-your-business" },
];

const archives = ["December 2025", "July 2023", "June 2023"];

const categories = [
  "3D Animation", "Branding & Art", "Branding & Illustration",
  "Degital Marketing", "Design & Development", "Uncategorized", "Web Development",
];

const sidebarServices = [
  "3D Animation", "Branding & Art", "Branding & Illustration",
  "Degital Marketing", "Design & Development", "Uncategorized", "Web Development",
];

const recentPostsWithImages = [
  { title: "10 Ways to Achieve your business goal", date: "July 9, 2023", image: "/images/blog-post-main.jpg", slug: "/blog/10-ways-to-achieve-your-business-goal" },
  { title: "Necessity may give us best virtual court", date: "July 9, 2023", image: "/images/blog-necessity.jpg", slug: "/blog/necessity-may-give-us-best-virtual-court" },
  { title: "Top crypto exchange influencers in china", date: "July 9, 2023", image: "/images/blog-crypto.jpg", slug: "/blog/top-crypto-exchange-influencers" },
];

const sidebarTags = ["Analytics", "Consultingt", "Endless", "Reliable", "support", "Unique Technologies"];

const galleryImages = [
  "/images/gallery-ins1.jpg", "/images/gallery-ins2.jpg", "/images/gallery-ins3.jpg",
  "/images/gallery-ins4.jpg", "/images/gallery-ins5.jpg",
];

/* ─── Shared styles ─── */
const heading = "font-display font-extrabold text-[#111827] leading-tight";
const body = "text-[#4b5563] leading-[1.85] text-[16px] font-body";

const BlogPage = () => {
  return (
    <Layout>
      <PageBanner
        title="News & Blog"
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "Blog" }]}
        backgroundImage="/images/banner-blog.jpg"
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Blog Posts */}
            <div className="lg:col-span-8 space-y-0">
              {blogPosts.map((post, i) => (
                <BlogCard key={post.title} post={post} index={i} />
              ))}
            </div>

            {/* Sidebar */}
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

/* ─── Blog Card ─── */
const BlogCard = ({ post, index }: { post: typeof blogPosts[0]; index: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.article
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerContainer}
      className="pb-14 mb-14 border-b border-[#e5e7eb] last:border-b-0 last:mb-0 last:pb-0"
    >
      {/* Meta - above image like reference */}
      <motion.div variants={fadeUp} custom={0} className="flex items-center gap-6 mb-5">
        <span className="flex items-center gap-2 text-[15px] text-[#111827] font-body font-medium">
          <Calendar size={15} className="text-[hsl(260,60%,55%)]" />
          {post.date}
        </span>
        <span className="flex items-center gap-2 text-[15px] text-[#111827] font-body font-medium">
          <MessageSquare size={15} className="text-[hsl(260,60%,55%)]" />
          Comments ({post.comments})
        </span>
      </motion.div>

      {/* Title */}
      <motion.div variants={fadeUp} custom={1}>
        <Link to={post.slug}>
          <h2
            className={`text-[1.75rem] md:text-[2.1rem] lg:text-[2.4rem] ${heading} mb-5 hover:text-[hsl(260,60%,55%)] transition-colors duration-300 leading-[1.2]`}
            style={{ WebkitFontSmoothing: "antialiased", textRendering: "optimizeLegibility" }}
          >
            {post.title}
          </h2>
        </Link>
      </motion.div>

      {/* Excerpt */}
      <motion.p variants={fadeUp} custom={2} className={`${body} mb-6`}>
        {post.excerpt}
      </motion.p>

      {/* Explore More */}
      <motion.div variants={fadeUp} custom={3} className="mb-8">
        <Link
          to={post.slug}
          className="inline-flex items-center gap-2.5 text-[15px] font-bold text-[#111827] font-body group relative"
        >
          <span className="relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#111827] group-hover:after:w-full after:transition-all after:duration-300">
            Explore More
          </span>
          <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </Link>
      </motion.div>

      {/* Image with author overlay */}
      <motion.div
        variants={scaleIn}
        custom={4}
        className="rounded-lg overflow-hidden relative group"
      >
        <Link to={post.slug}>
          <motion.img
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.6 }}
            src={post.image}
            alt={post.title}
            className="w-full h-auto object-cover"
          />
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="absolute bottom-4 left-4 flex items-center gap-2.5 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg"
        >
          <div className="w-8 h-8 rounded-full bg-[#e5e7eb] flex items-center justify-center">
            <User size={15} className="text-[#9ca3af]" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider font-body">
            BY: <span className="text-[hsl(260,60%,55%)]">CODEXCONQUER@GMAIL.COM</span>
          </span>
        </motion.div>
      </motion.div>
    </motion.article>
  );
};

/* ─── Sidebar ─── */
const Sidebar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.aside
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="space-y-10"
    >
      {/* Search - simple like reference */}
      <motion.div variants={fadeRight}>
        <h3 className={`${heading} text-[17px] mb-3`}>Search</h3>
        <div className="flex items-stretch border border-[#d1d5db]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#9ca3af] outline-none bg-white font-body border-none"
          />
          <button className="px-5 py-2.5 border-l border-[#d1d5db] text-sm font-body font-semibold text-[#111827] hover:bg-[#f3f4f6] transition-colors duration-200">
            Search
          </button>
        </div>
      </motion.div>

      {/* Recent Posts - bold heading, purple links */}
      <motion.div variants={fadeRight} custom={1}>
        <h3 className={`${heading} text-xl mb-4`}>Recent Posts</h3>
        <ul className="space-y-2.5">
          {recentPostsList.map((post, i) => (
            <motion.li key={post.title} variants={fadeLeft} custom={i}>
              <Link
                to={post.slug}
                className="text-[15px] text-[hsl(260,60%,55%)] hover:text-[hsl(0,78%,52%)] transition-colors duration-300 font-body leading-relaxed block hover:translate-x-1 transition-transform"
              >
                {post.title}
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Recent Comments */}
      <motion.div variants={fadeRight} custom={2}>
        <h3 className={`${heading} text-xl mb-3`}>Recent Comments</h3>
        <p className="text-[15px] text-[#6b7280] font-body">No comments to show.</p>
      </motion.div>

      {/* Archives */}
      <motion.div variants={fadeRight} custom={3}>
        <h3 className={`${heading} text-xl mb-3`}>Archives</h3>
        <ul className="space-y-2.5">
          {archives.map((a, i) => (
            <motion.li key={a} variants={fadeLeft} custom={i}>
              <Link to="/blog" className="text-[15px] text-[hsl(260,60%,55%)] hover:text-[hsl(0,78%,52%)] transition-colors duration-300 font-body block hover:translate-x-1 transition-transform">
                {a}
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Categories */}
      <motion.div variants={fadeRight} custom={4}>
        <h3 className={`${heading} text-xl mb-3`}>Categories</h3>
        <ul className="space-y-2.5">
          {categories.map((c, i) => (
            <motion.li key={c} variants={fadeLeft} custom={i}>
              <Link to="/blog" className="text-[15px] text-[hsl(260,60%,55%)] hover:text-[hsl(0,78%,52%)] transition-colors duration-300 font-body block hover:translate-x-1 transition-transform">
                {c}
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Main Services */}
      <motion.div variants={fadeRight} custom={5}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-[6px] h-6 bg-[hsl(260,60%,55%)] rounded-full" />
          <h3 className={`${heading} text-lg`}>Main Services</h3>
        </div>
        <div className="space-y-2.5">
          {sidebarServices.map((service, i) => (
            <motion.div
              key={service}
              variants={fadeRight}
              custom={i + 6}
              whileHover={{ x: 5 }}
              className="flex items-center justify-between px-5 py-4 rounded-xl bg-[#fafafa] hover:bg-[hsl(260,60%,55%)]/5 border-l-4 border-transparent hover:border-[hsl(260,60%,55%)] transition-all duration-300 cursor-pointer group"
            >
              <span className="text-[15px] font-semibold text-[#374151] font-body group-hover:text-[hsl(260,60%,55%)] transition-colors duration-300">
                {service}
              </span>
              <div className="w-10 h-10 rounded-lg bg-[hsl(260,60%,55%)] flex items-center justify-center group-hover:rotate-45 transition-all duration-400 shadow-md">
                <ArrowUpRight size={16} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Search - styled with purple button */}
      <motion.div variants={fadeRight} custom={7}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-[6px] h-6 bg-[hsl(260,60%,55%)] rounded-full" />
          <h3 className={`${heading} text-lg`}>Search</h3>
        </div>
        <div className="flex items-stretch rounded-xl overflow-hidden border border-[#e5e7eb] shadow-sm bg-white">
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 px-5 py-4 text-sm text-[#111827] placeholder:text-[#9ca3af] outline-none bg-transparent font-body"
          />
          <button className="bg-[hsl(260,60%,55%)] text-white px-7 flex items-center justify-center hover:bg-[hsl(260,60%,48%)] transition-colors duration-300">
            <Search size={20} />
          </button>
        </div>
      </motion.div>

      {/* Recent Posts with thumbnails */}
      <motion.div variants={fadeRight} custom={8}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-[6px] h-6 bg-[hsl(260,60%,55%)] rounded-full" />
          <h3 className={`${heading} text-lg`}>Recent Post</h3>
        </div>
        <div className="space-y-5">
          {recentPostsWithImages.map((post, i) => (
            <motion.div
              key={post.title}
              variants={fadeRight}
              custom={i + 9}
              whileHover={{ x: 3 }}
              className="flex items-center gap-4 group cursor-pointer"
            >
              <Link to={post.slug} className="flex-shrink-0">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-[80px] h-[75px] rounded-xl object-cover group-hover:scale-105 transition-transform duration-300 shadow-sm"
                />
              </Link>
              <div>
                <p className="text-xs text-[hsl(0,78%,52%)] font-bold mb-1.5 font-body tracking-wide uppercase">
                  {post.date}
                </p>
                <Link to={post.slug}>
                  <h4 className="text-[14px] font-bold text-[#111827] font-display group-hover:text-[hsl(260,60%,55%)] transition-colors duration-300 leading-snug">
                    {post.title}
                  </h4>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Tags */}
      <motion.div variants={fadeRight} custom={10}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-[6px] h-6 bg-[hsl(260,60%,55%)] rounded-full" />
          <h3 className={`${heading} text-lg`}>Tags</h3>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {sidebarTags.map((tag) => (
            <motion.span
              key={tag}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-5 py-2.5 border border-[#e5e7eb] rounded-full text-sm text-[#4b5563] font-body font-medium hover:bg-[hsl(260,60%,55%)] hover:text-white hover:border-[hsl(260,60%,55%)] transition-all duration-300 cursor-pointer hover:shadow-md"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Phone CTA Card */}
      <motion.div
        variants={fadeRight}
        custom={11}
        whileHover={{ y: -5 }}
        className="relative rounded-2xl overflow-hidden group shadow-xl"
      >
        <div className="absolute inset-0 bg-[#111827]/80 group-hover:bg-[#111827]/85 transition-colors duration-500 z-10" />
        <img src="/images/blog-post-main.jpg" alt="" className="w-full h-[320px] object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-20">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-18 h-18 w-[72px] h-[72px] rounded-full border-2 border-[hsl(0,78%,52%)] flex items-center justify-center mb-5"
            style={{ background: "hsla(0, 78%, 52%, 0.15)" }}
          >
            <Phone size={28} className="text-[hsl(0,78%,52%)]" />
          </motion.div>
          <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-3 tracking-wider" style={{ WebkitFontSmoothing: "antialiased" }}>
            +215 5747 6654
          </h3>
          <p className="text-white/70 text-sm leading-relaxed font-body italic">
            Monday – Friday: 7:00 am<br />-8:00 pm 24/7 Emergency<br />Service
          </p>
        </div>
      </motion.div>
    </motion.aside>
  );
};

/* ─── Gallery Strip ─── */
const GalleryStrip = () => (
  <section className="overflow-hidden bg-white pt-10">
    <div className="flex animate-marquee" style={{ animationDuration: "25s" }}>
      {[...galleryImages, ...galleryImages, ...galleryImages, ...galleryImages].map((img, i) => (
        <div key={i} className="flex-shrink-0 w-[200px] md:w-[260px] h-[170px] md:h-[200px] relative group overflow-hidden cursor-pointer">
          <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 bg-[hsl(260,60%,55%)]/0 group-hover:bg-[hsl(260,60%,55%)]/50 transition-all duration-500 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"
            >
              <Instagram size={22} className="text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500" />
            </motion.div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

/* ─── CTA Banner ─── */
const CTABanner = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 md:py-20 bg-white">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl overflow-hidden group"
          style={{
            background: "linear-gradient(135deg, hsl(228, 30%, 18%) 0%, hsl(25, 85%, 45%) 30%, hsl(340, 70%, 55%) 60%, hsl(280, 45%, 60%) 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-15 bg-cover bg-center group-hover:scale-110 transition-transform duration-[1.5s]"
            style={{ backgroundImage: "url('/images/banner-services.jpg')" }}
          />
          {/* Geometric shapes */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-br-full" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/5 rounded-tl-full" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-14 md:py-18 gap-8">
            <motion.h3
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-2xl md:text-3xl lg:text-[2.5rem] font-display font-extrabold text-white leading-tight"
              style={{ WebkitFontSmoothing: "antialiased" }}
            >
              Looking for a Design Partner?
            </motion.h3>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/contactus"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-[hsl(0,78%,52%)] to-[hsl(340,85%,50%)] text-white px-10 py-4.5 rounded-full font-bold uppercase tracking-[0.12em] text-sm shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500 group/btn"
              >
                GET STARTED
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover/btn:bg-white/30 transition-colors"
                >
                  <ArrowRight size={18} />
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogPage;
