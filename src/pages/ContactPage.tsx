import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, Star, Code, Zap, Clock, Users, Globe, Settings, RefreshCw, ArrowRight, Plus, Minus } from "lucide-react";
import { useState, useRef } from "react";
import { Link } from "react-router-dom";

const contactCards = [
  {
    icon: Mail,
    title: "Email Us",
    lines: ["info@codexconquer.com", "Quick response within 24 hours"],
  },
  {
    icon: Phone,
    title: "Phone Number",
    lines: ["Direct Call  +91 – 7330722274", "WhatsApp +44 – 7448579136", "Instant consultation available"],
  },
  {
    icon: MapPin,
    title: "Location/Address",
    lines: ["Aziziyah, Jeddah, Saudi Arabia | India", "Serving clients across the Middle East, Asia, Europe, and North America"],
  },
];

const whyChooseItems = [
  { icon: Star, title: "Top-Rated Development Company", text: "Globally recognized software development company with a proven track record." },
  { icon: Settings, title: "Custom IT Solutions", text: "Tailored software solutions designed for your specific business needs." },
  { icon: RefreshCw, title: "Agile Methodology", text: "Faster project delivery with iterative development and continuous feedback. Tailored software solutions designed for your specific business needs." },
  { icon: Globe, title: "24/7 Technical Support", text: "Round-the-clock support for clients worldwide with quick response times." },
  { icon: Users, title: "Expert Team", text: "Skilled developers, designers, and consultants dedicated to your success." },
];

const faqs = [
  {
    question: "What technologies do you use for web development?",
    answer: `Our web development team uses a wide range of modern technologies:

• Frontend: HTML5, CSS3, JavaScript (React, Vue, Angular)
• Backend: Node.js, Python (Django, Flask), PHP (Laravel), Ruby on Rails
• Databases: MySQL, PostgreSQL, MongoDB
• E-commerce: Shopify, WooCommerce, Magento
• CMS: WordPress, Drupal, Joomla

We choose the best technology stack based on your specific project requirements.`,
  },
  {
    question: "Do you build apps for iOS and Android?",
    answer: `Yes, we develop applications for both iOS and Android platforms.

We offer two approaches:
• Native Development: Using Swift/Objective-C for iOS and Kotlin/Java for Android for optimal performance
• Cross-Platform Development: Using React Native or Flutter for apps that work on both platforms with a single codebase

During our consultation, we will recommend the best approach based on your budget, timeline, and feature requirements.`,
  },
  {
    question: "How can I enroll in your online courses?",
    answer: `Enrolling in our online courses is straightforward:

1. Browse our course catalog on the website
2. Select the course you are interested in
3. Click the "Enroll Now" button
4. Create an account and complete the payment process
5. You will receive immediate access to the course materials

We also offer corporate training packages, contact our sales team for more information.`,
  },
];

const galleryImages = [
  "/images/gallery-ins5.jpg",
  "/images/gallery-ins4.jpg",
  "/images/gallery-ins3.jpg",
  "/images/gallery-ins2.jpg",
  "/images/gallery-ins1.jpg",
];

/* ─── FAQ Accordion Item ─── */
const FAQItem = ({ faq, index }: { faq: typeof faqs[0]; index: number }) => {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-[hsl(0_0%_88%)]"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <h3 className="text-lg font-display font-bold text-[hsl(0_0%_10%)] group-hover:text-[hsl(260_60%_50%)] transition-colors pr-4">
          {faq.question}
        </h3>
        <motion.div
          animate={{ rotate: open ? 0 : 0 }}
          className="flex-shrink-0 w-8 h-8 rounded-full border border-[hsl(0_0%_85%)] flex items-center justify-center group-hover:border-[hsl(260_60%_55%)] transition-colors"
        >
          {open ? (
            <Minus size={16} className="text-[hsl(0_0%_40%)]" />
          ) : (
            <Plus size={16} className="text-[hsl(0_0%_40%)]" />
          )}
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="overflow-hidden"
      >
        <div className="pb-6 text-sm text-[hsl(0_0%_45%)] leading-[1.9] whitespace-pre-line">
          {faq.answer}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ContactPage = () => {
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", subject: "", message: "" });
  const faqRef = useRef(null);
  const faqInView = useInView(faqRef, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ firstName: "", lastName: "", email: "", subject: "", message: "" });
  };

  return (
    <Layout>
      <PageBanner
        title="Contact Us"
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "Contact Us" }]}
        subtitle="CodeXConquer – Your Technology Partner"
        description="Get in touch with a leading software development company for custom IT Solutions, Enterprise Software, Mobile App Development and Digital Transformation Services."
        backgroundImage="/images/banner-services.jpg"
      />

      {/* ═══ Contact Info Cards ═══ */}
      <section className="py-20" style={{ background: "hsl(0 0% 100%)" }}>
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactCards.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-20 h-20 rounded-full bg-[hsl(260_60%_55%)] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[hsl(260_60%_55%/0.3)]"
                >
                  <item.icon className="w-8 h-8 text-[hsl(0_0%_100%)]" />
                </motion.div>
                <h3 className="text-xl font-display font-bold text-[hsl(0_0%_10%)] mb-3">{item.title}</h3>
                {item.lines.map((line, j) => (
                  <p key={j} className="text-sm text-[hsl(0_0%_50%)] leading-relaxed">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Why Choose CodeXConquer ═══ */}
      <section className="py-24" style={{ background: "hsl(220 50% 15%)" }}>
        <div className="container max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[hsl(0_0%_100%)] text-center mb-16"
          >
            Why Choose CodeXConquer
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="rounded-xl p-7 text-center group cursor-default transition-all duration-300"
                style={{ background: "hsl(215 45% 20%)" }}
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-14 h-14 rounded-lg flex items-center justify-center mx-auto mb-5"
                  style={{ background: "hsl(210 50% 30%)" }}
                >
                  <item.icon className="w-7 h-7 text-[hsl(200_80%_60%)]" />
                </motion.div>
                <h4 className="text-base font-display font-bold text-[hsl(0_0%_100%)] mb-3">{item.title}</h4>
                <p className="text-sm text-[hsl(210_20%_65%)] leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Map + Contact Form ═══ */}
      <section className="py-0" style={{ background: "hsl(0 0% 100%)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="min-h-[500px] lg:min-h-[650px] relative cursor-pointer group"
            onClick={() => window.open("https://www.google.com/maps/place/Aziziyah,+Jeddah+Saudi+Arabia", "_blank")}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59512.97!2d39.1!3d21.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d4b1b5d5f5b7%3A0x5e1b2f0b0b0b0b0b!2sAziziyah%2C%20Jeddah%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block", minHeight: "500px", pointerEvents: "none" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="CodeXConquer Location - Aziziyah, Jeddah, Saudi Arabia"
            />
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-10 lg:p-16 flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[hsl(0_0%_10%)] mb-4">
              Keep In Touch
            </h2>
            <p className="text-[hsl(0_0%_45%)] mb-8 leading-relaxed">
              We would love to hear from you!<br />
              Reach out with your queries, ideas, or feedback and our team will get back to you promptly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  required
                  className="w-full bg-[hsl(220_15%_95%)] text-[hsl(0_0%_10%)] px-5 py-4 rounded-lg border-none outline-none focus:ring-2 focus:ring-[hsl(260_60%_55%/0.5)] placeholder:text-[hsl(0_0%_55%)] transition-all text-sm"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  required
                  className="w-full bg-[hsl(220_15%_95%)] text-[hsl(0_0%_10%)] px-5 py-4 rounded-lg border-none outline-none focus:ring-2 focus:ring-[hsl(260_60%_55%/0.5)] placeholder:text-[hsl(0_0%_55%)] transition-all text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full bg-[hsl(220_15%_95%)] text-[hsl(0_0%_10%)] px-5 py-4 rounded-lg border-none outline-none focus:ring-2 focus:ring-[hsl(260_60%_55%/0.5)] placeholder:text-[hsl(0_0%_55%)] transition-all text-sm"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  className="w-full bg-[hsl(220_15%_95%)] text-[hsl(0_0%_10%)] px-5 py-4 rounded-lg border-none outline-none focus:ring-2 focus:ring-[hsl(260_60%_55%/0.5)] placeholder:text-[hsl(0_0%_55%)] transition-all text-sm"
                />
              </div>
              <textarea
                placeholder="Your Message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="w-full bg-[hsl(220_15%_95%)] text-[hsl(0_0%_10%)] px-5 py-4 rounded-lg border-none outline-none focus:ring-2 focus:ring-[hsl(260_60%_55%/0.5)] placeholder:text-[hsl(0_0%_55%)] resize-none transition-all text-sm"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-[hsl(260_60%_55%)] text-[hsl(0_0%_100%)] px-10 py-4 rounded-lg font-semibold text-sm uppercase tracking-wider hover:bg-[hsl(260_60%_48%)] transition-all shadow-lg shadow-[hsl(260_60%_55%/0.3)]"
              >
                SEND MESSAGES
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ═══ FAQ Section ═══ */}
      <section ref={faqRef} className="py-24" style={{ background: "hsl(0 0% 100%)" }}>
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left - Image with decorative shapes */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={faqInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative">
                {/* Blue circle outline */}
                <motion.div
                  animate={faqInView ? { rotate: 360 } : {}}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-8 -left-8 w-[110%] h-[110%] rounded-full border-[3px] border-[hsl(210_90%_55%)]"
                  style={{ borderRadius: "50% 50% 50% 50% / 45% 55% 45% 55%" }}
                />
                {/* Cyan arc */}
                <motion.div
                  animate={faqInView ? { rotate: -360 } : {}}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-4 -right-4 w-[105%] h-[105%] rounded-full border-[3px] border-[hsl(180_70%_55%)]"
                  style={{ borderRadius: "55% 45% 55% 45% / 50% 50% 50% 50%", borderTopColor: "transparent", borderLeftColor: "transparent" }}
                />

                {/* Main image */}
                <div className="relative z-10 rounded-2xl overflow-hidden">
                  <img
                    src="/images/faq-main.png"
                    alt="FAQ"
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Decorative elements */}
                <motion.img
                  src="/images/faq-shape1.png"
                  alt=""
                  animate={faqInView ? { y: [0, -10, 0] } : {}}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 right-12 w-6 h-6 z-20"
                />
                <motion.img
                  src="/images/faq-shape2.png"
                  alt=""
                  animate={faqInView ? { y: [0, 8, 0], rotate: [0, 15, 0] } : {}}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-8 -left-4 w-5 h-5 z-20"
                />
                <motion.img
                  src="/images/faq-shape3.png"
                  alt=""
                  animate={faqInView ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-2 left-16 w-5 h-5 z-20"
                />
                <motion.img
                  src="/images/faq-shape4.png"
                  alt=""
                  animate={faqInView ? { y: [0, -8, 0], x: [0, 5, 0] } : {}}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-20 -right-6 w-6 h-6 z-20"
                />
              </div>
            </motion.div>

            {/* Right - FAQ */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={faqInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[hsl(260_60%_55%)] mb-3 block">
                Frequently asked questions
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[hsl(0_0%_10%)] leading-[1.15] mb-4">
                Are You Confused!<br />
                Question & Answers.
              </h2>
              <p className="text-[hsl(0_0%_50%)] mb-8 leading-relaxed">
                Find quick answers to the most common questions about our services and process.
              </p>

              <div>
                {faqs.map((faq, i) => (
                  <FAQItem key={faq.question} faq={faq} index={i} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ Gallery Strip ═══ */}
      <section className="overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex"
        >
          {[...galleryImages, ...galleryImages].map((img, i) => (
            <div
              key={`gallery-${i}`}
              className="flex-shrink-0 w-1/3 md:w-1/5 relative group overflow-hidden"
            >
              <img
                src={img}
                alt=""
                className="w-full h-56 md:h-72 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[hsl(0_0%_0%/0)] group-hover:bg-[hsl(0_0%_0%/0.3)] transition-colors duration-300" />
            </div>
          ))}
        </motion.div>
      </section>

      {/* ═══ CTA Banner ═══ */}
      <section className="py-16" style={{ background: "hsl(0 0% 97%)" }}>
        <div className="container max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl overflow-hidden min-h-[200px] flex items-center"
            style={{
              background: "linear-gradient(135deg, hsl(0 78% 52% / 0.9), hsl(340 85% 60% / 0.8), hsl(260 60% 65% / 0.7))",
            }}
          >
            <img
              src="/images/service-card-bg1.jpg"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
            />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full px-10 md:px-16 py-12 gap-8">
              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[hsl(0_0%_100%)] leading-[1.1]"
              >
                Looking for a Design Partner?
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <Link
                  to="/contactus"
                  className="group flex-shrink-0 inline-flex items-center gap-3 bg-[hsl(0_78%_52%)] text-[hsl(0_0%_100%)] pl-8 pr-3 py-3.5 rounded-full font-semibold text-base uppercase tracking-wider hover:bg-[hsl(0_78%_45%)] transition-all hover:scale-105 shadow-xl"
                >
                  GET STARTED
                  <span className="w-10 h-10 rounded-full bg-[hsl(0_0%_100%/0.2)] flex items-center justify-center group-hover:bg-[hsl(0_0%_100%/0.3)] group-hover:rotate-45 transition-all duration-300">
                    <ArrowRight size={18} />
                  </span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
