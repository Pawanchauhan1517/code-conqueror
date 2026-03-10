import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search, ChevronDown, ChevronRight, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Service", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Contact", path: "/contactus" },
  {
    label: "Blog",
    path: "/blog",
    children: [
      { label: "Blog", path: "/blog" },
      { label: "10 Ways to Achieve Your Business Goal", path: "/blog/10-ways-to-achieve-your-business-goal" },
    ],
  },
];

const sideNavLinks = [
  { label: "HOME", path: "/" },
  { label: "ABOUT US", path: "/about" },
  {
    label: "PAGES",
    children: [
      { label: "Services", path: "/services" },
      { label: "Our Team", path: "/team" },
      { label: "Portfolio", path: "/portfolio" },
      { label: "Career", path: "/career" },
    ],
  },
  { label: "CONTACT US", path: "/contactus" },
];

const Header = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openSideDropdown, setOpenSideDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md shadow-lg"
            : ""
        }`}
        style={!scrolled ? {
          background: "linear-gradient(135deg, hsl(0 78% 42%) 0%, hsl(0 78% 52%) 30%, hsl(350 80% 48%) 60%, hsl(340 75% 45%) 100%)",
        } : undefined}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center h-[72px]">
          {/* Logo — left */}
          <Link to="/" className="flex-shrink-0 mr-auto lg:mr-0">
            <motion.img
              src="/images/logo.png"
              alt="CodeXConquer"
              className="h-11 w-11 rounded-full object-cover"
              whileHover={{ rotate: 360, scale: 1.08 }}
              transition={{ duration: 0.6 }}
            />
          </Link>

          {/* Desktop Nav — centered */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-12 mx-8">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={link.path}
                  className={`relative flex items-center gap-1.5 text-[15px] font-medium tracking-wider transition-all duration-300 py-2 uppercase ${
                    location.pathname === link.path
                      ? scrolled
                        ? "text-primary"
                        : "text-white"
                      : scrolled
                        ? "text-foreground/70 hover:text-primary"
                        : "text-white/75 hover:text-white"
                  }`}
                  style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.05em" }}
                >
                  {link.label}
                  {link.children && (
                    <motion.span
                      animate={{ rotate: openDropdown === link.label ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                  {/* Hover underline */}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full transition-all duration-300 ${
                      scrolled ? "bg-primary" : "bg-white"
                    } ${
                      location.pathname === link.path
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.children && openDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-0 mt-3 bg-card border border-border rounded-xl shadow-2xl min-w-[280px] py-2 z-50"
                    >
                      {link.children.map((child, i) => (
                        <motion.div
                          key={child.path}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <Link
                            to={child.path}
                            className="block px-5 py-3 text-sm text-secondary-foreground hover:bg-primary/10 hover:text-primary hover:pl-7 transition-all duration-200"
                          >
                            {child.label}
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right — hamburger button */}
          <div className="flex items-center gap-3 ml-auto lg:ml-0">
            {/* Desktop hamburger — dark circle like reference */}
            <motion.button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`hidden lg:flex w-12 h-12 rounded-full items-center justify-center transition-all duration-300 ${
                scrolled
                  ? "bg-foreground/10 text-foreground hover:bg-foreground/20"
                  : "bg-[hsl(228,25%,12%)] text-white hover:bg-[hsl(228,25%,18%)]"
              }`}
              style={{ boxShadow: "0 4px 15px rgba(0,0,0,0.3)" }}
            >
              <Menu size={20} strokeWidth={2.5} />
            </motion.button>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                scrolled
                  ? "text-foreground"
                  : "text-white bg-white/10"
              }`}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Side Panel (Desktop) ── */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-background/60 backdrop-blur-sm z-[60]"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[300px] bg-card z-[70] flex flex-col shadow-2xl"
            >
              <div className="p-6 flex items-center justify-between border-b border-border">
                <Link to="/" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
                  <img src="/images/logo.png" alt="CodeXConquer" className="h-9 w-9 rounded-full" />
                  <span className="font-display font-bold text-foreground text-lg">CodeXConquer</span>
                </Link>
                <motion.button
                  onClick={() => setSidebarOpen(false)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <X size={16} />
                </motion.button>
              </div>

              <div className="px-6 py-4 border-b border-border">
                <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2.5">
                  <input
                    type="text"
                    placeholder="Search Here"
                    className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none flex-1"
                  />
                  <Search size={16} className="text-muted-foreground" />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-1">
                {sideNavLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                  >
                    {link.children ? (
                      <>
                        <button
                          onClick={() =>
                            setOpenSideDropdown(openSideDropdown === link.label ? null : link.label)
                          }
                          className="w-full flex items-center justify-between py-3 text-sm font-semibold text-foreground hover:text-primary transition-colors duration-300 tracking-wide"
                        >
                          {link.label}
                          <motion.span
                            animate={{ rotate: openSideDropdown === link.label ? 90 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronRight className="w-4 h-4" />
                          </motion.span>
                        </button>
                        <AnimatePresence>
                          {openSideDropdown === link.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden pl-4 space-y-1 border-l-2 border-primary/20 ml-2"
                            >
                              {link.children.map((child, j) => (
                                <motion.div
                                  key={child.path}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: j * 0.05 }}
                                >
                                  <Link
                                    to={child.path}
                                    className="block py-2 text-sm text-muted-foreground hover:text-primary hover:translate-x-1 transition-all duration-200"
                                    onClick={() => setSidebarOpen(false)}
                                  >
                                    {child.label}
                                  </Link>
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={link.path!}
                        className="block py-3 text-sm font-semibold text-foreground hover:text-primary transition-colors duration-300 tracking-wide"
                        onClick={() => setSidebarOpen(false)}
                      >
                        {link.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="p-6 border-t border-border">
                <div className="flex items-center gap-3">
                  {[
                    { icon: Instagram, href: "https://www.instagram.com/codexconquer/" },
                    { icon: Facebook, href: "https://www.facebook.com/share/1AZMKNj8KF/" },
                    { icon: Linkedin, href: "https://www.linkedin.com/company/codexconquer/" },
                    { icon: Youtube, href: "https://youtube.com/@codexquestmedia" },
                  ].map(({ icon: Icon, href }, i) => (
                    <motion.a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.06 }}
                    >
                      <Icon size={14} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-[72px] z-40 bg-card lg:hidden overflow-y-auto"
          >
            <div className="p-6 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    to={link.path}
                    className="block py-3 text-base font-semibold text-foreground border-b border-border/50 hover:text-primary transition-colors"
                    onClick={() => !link.children && setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="pl-4 space-y-1 mt-1 mb-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  to="/contactus"
                  className="block w-full text-center btn-gradient text-primary-foreground px-6 py-3 rounded-full font-semibold mt-6"
                  onClick={() => setMobileOpen(false)}
                >
                  GET STARTED
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
