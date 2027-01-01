import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX, FiTrendingUp } from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Calculator", href: "/#calculator" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  // SCROLL DETECTION
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      if (location.pathname !== "/") {
        return;
      }

      let current = "Home";

      navLinks.forEach((link) => {
        const sectionId = link.href.split("#")[1];
        const section = document.getElementById(sectionId);

        if (section && section.getBoundingClientRect().top <= 180) {
          current = link.name;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname]);

  // HANDLE PAGE NAVIGATION AND SECTION SCROLLING
  useEffect(() => {
    setMenuOpen(false);

    if (location.pathname === "/calculators") {
      setActive("Calculators");
    } else {
      setActive("Home");
    }

    // Scroll to requested homepage section
    if (location.pathname === "/" && location.hash) {
      const sectionId = location.hash.replace("#", "");

      const scrollToSection = () => {
        const section = document.getElementById(sectionId);

        if (section) {
          const offset = 110;

          const top =
            section.getBoundingClientRect().top + window.scrollY - offset;

          window.scrollTo({
            top: Math.max(0, top),
            behavior: "smooth",
          });
        }
      };

      // Wait for the homepage section to render
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(scrollToSection);
      });

      return () => cancelAnimationFrame(frame);
    }

    // Scroll to top when opening calculators without a hash
    if (location.pathname === "/calculators" && !location.hash) {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }
  }, [location.pathname, location.hash]);

  // CLOSE MENU ON ESCAPE
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleNavigation = (name) => {
    setActive(name);
    setMenuOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`mx-auto max-w-[1440px] rounded-full border transition-all duration-500 ${
            scrolled
              ? "border-[#e8dfce] bg-[#faf9f6]/95 shadow-[0_10px_35px_rgba(40,35,20,0.09)]"
              : "border-white/80 bg-white/85 shadow-[0_5px_25px_rgba(40,35,20,0.05)]"
          } backdrop-blur-2xl`}
        >
          <div className="flex h-[68px] items-center justify-between px-4 sm:h-[76px] sm:px-7 lg:px-8 xl:px-10">
            {/* BRAND */}
            <Link
              to="/#home"
              onClick={() => handleNavigation("Home")}
              className="group flex shrink-0 items-center gap-3"
            >
              <motion.div
                whileHover={{ rotate: -8, scale: 1.06 }}
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#d9bd80] bg-gradient-to-br from-[#d9bd80] via-[#b58a43] to-[#a77932] text-white shadow-[0_4px_15px_rgba(181,138,67,0.2)] sm:h-12 sm:w-12"
              >
                <FiTrendingUp size={23} strokeWidth={2} />

                <span className="absolute -right-0.5 top-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#f2d69b]" />
              </motion.div>

              <div>
                <h2 className="font-heading text-[19px] font-extrabold leading-none tracking-[-1px] text-[#191c19] sm:text-[23px]">
                  DIGHE<span className="text-[#bd9148]">.</span>
                </h2>

                <p className="mt-1.5 text-[8px] font-bold tracking-[3px] text-[#9a8258] sm:text-[9px]">
                  INVESTMENT
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
              {navLinks.map((link) => {
                const isActive =
                  location.pathname === "/" && active === link.name;

                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => handleNavigation(link.name)}
                    className={`group relative py-3 text-[13px] font-semibold transition-colors duration-300 xl:text-sm ${
                      isActive
                        ? "text-[#ad803b]"
                        : "text-[#55574f] hover:text-[#ad803b]"
                    }`}
                  >
                    {link.name}

                    {isActive && (
                      <motion.span
                        layoutId="dighe-nav-active"
                        className="absolute -bottom-0.5 left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-[#a77932] to-[#e5c88b]"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* DESKTOP ACTIONS */}
            <div className="hidden items-center gap-3 lg:flex">
              {/* CALCULATORS BUTTON */}
              <Link
                to="/calculators"
                onClick={() => handleNavigation("Calculators")}
                className={`group flex items-center gap-2 rounded-full border px-4 py-3 text-[12px] font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                  location.pathname === "/calculators"
                    ? "border-[#bd9148] bg-[#f1e8d7] text-[#a77932]"
                    : "border-[#c29448]/50 bg-[#f5efe4] text-[#a77932] hover:border-[#a77932] hover:bg-[#191c19] hover:text-white"
                }`}
              >
                <FiTrendingUp size={16} />
                Calculators
                <FiArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              {/* CONTACT BUTTON */}
              <Link
                to="/#contact"
                onClick={() => handleNavigation("Contact")}
                className="group flex items-center gap-3 rounded-full bg-[#191c19] px-5 py-3.5 text-[12px] font-bold text-white shadow-[0_5px_15px_rgba(25,28,25,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b58a43]"
              >
                Let's Talk
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                  <FiArrowUpRight size={16} />
                </span>
              </Link>
            </div>

            {/* MOBILE TOGGLE */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6dfcf] bg-[#f6f1e7] text-[#191c19] transition-colors hover:bg-[#eadfc9] lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  {menuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </motion.div>

        {/* MOBILE DROPDOWN */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-3 max-w-[1440px] overflow-hidden rounded-[24px] border border-[#e9e0d0] bg-[#faf9f6]/98 shadow-[0_20px_50px_rgba(30,25,15,0.12)] backdrop-blur-2xl lg:hidden"
            >
              <nav className="flex flex-col p-4 sm:p-5">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <Link
                      to={link.href}
                      onClick={() => handleNavigation(link.name)}
                      className={`flex items-center justify-between rounded-xl px-4 py-4 text-sm font-semibold transition-colors ${
                        location.pathname === "/" && active === link.name
                          ? "bg-[#f1e8d7] text-[#ad803b]"
                          : "text-[#30342e] hover:bg-[#f5f0e7]"
                      }`}
                    >
                      {link.name}
                      <FiArrowUpRight size={17} />
                    </Link>
                  </motion.div>
                ))}

                {/* MOBILE CALCULATORS LINK */}
                <Link
                  to="/calculators"
                  onClick={() => handleNavigation("Calculators")}
                  className="mt-2 flex items-center justify-between rounded-xl bg-[#f1e8d7] px-4 py-4 text-sm font-semibold text-[#a77932] transition-colors hover:bg-[#e9dcc5]"
                >
                  <span className="flex items-center gap-3">
                    <FiTrendingUp size={18} />
                    Investment Calculators
                  </span>

                  <FiArrowUpRight size={17} />
                </Link>

                {/* MOBILE CONTACT BUTTON */}
                <Link
                  to="/#contact"
                  onClick={() => handleNavigation("Contact")}
                  className="mt-4 flex items-center justify-center gap-3 rounded-full bg-[#191c19] py-4 text-sm font-bold text-white transition-colors hover:bg-[#b58a43]"
                >
                  Book a Consultation
                  <FiArrowUpRight size={18} />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MOBILE BACKDROP */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-[#191c19]/10 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
