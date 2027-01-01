import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiTrendingUp,
  FiArrowUpRight,
  FiArrowUp,
  FiMapPin,
  FiPhone,
  FiMail,
  FiInstagram,
  FiFacebook,
  FiMessageCircle,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const quickLinks = [
  { name: "Home", href: "/#home" },
  { name: "About Us", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Why Choose Us", href: "/#why-choose-us" },
  { name: "Calculators", href: "/calculators" },
  { name: "Contact", href: "/#contact" },
];

const services = [
  "Investment Planning",
  "Mutual Funds & SIPs",
  "Life Insurance",
  "Health Insurance",
  "General Insurance",
  "Traditional Savings",
];

const phone = "9822559709";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#191c19] text-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-[#c29448]/10" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#c29448]/5 blur-[100px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Main Footer */}
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr] lg:gap-10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-sm"
          >
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#d9bd80] via-[#b58a43] to-[#a77932] text-white">
                <FiTrendingUp size={23} />
              </div>

              <div>
                <h2 className="font-heading text-2xl font-extrabold tracking-tight">
                  DIGHE<span className="text-[#bd9148]">.</span>
                </h2>

                <p className="mt-1 text-[9px] font-bold tracking-[3px] text-[#d5b77d]">
                  INVESTMENT
                </p>
              </div>
            </Link>

            <p className="mt-6 text-sm leading-8 text-white/50">
              Personal financial guidance, investment planning and insurance
              assistance in Sangamner, Maharashtra.
            </p>

            <p className="mt-4 text-xs font-semibold tracking-[2px] text-[#d5b77d]">
              SMART FINANCIAL GUIDANCE.
            </p>
          </motion.div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 font-heading text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#d5b77d]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#bd9148]" />
                    {link.name}

                    <FiArrowUpRight
                      size={13}
                      className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 font-heading text-lg font-semibold">
              Our Services
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-2 text-sm text-white/50"
                >
                  <span className="h-1 w-1 rounded-full bg-[#bd9148]" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-heading text-lg font-semibold">
              Contact Details
            </h3>

            <div className="space-y-5">
              <div className="flex gap-3">
                <FiMapPin size={19} className="mt-1 shrink-0 text-[#d5b77d]" />

                <p className="text-sm leading-7 text-white/50">
                  13B, Second Floor, Top Ten Imperial Building, Near Market
                  Yard, Ganesh Nagar, Sangamner, Maharashtra - 422605.
                </p>
              </div>

              <a
                href={`tel:+91${phone}`}
                className="flex items-center gap-3 text-sm text-white/50 transition hover:text-[#d5b77d]"
              >
                <FiPhone size={18} className="text-[#d5b77d]" />
                +91 98225 59709
              </a>

              <a
                href="mailto:info@digheinvestment.com"
                className="flex items-center gap-3 text-sm text-white/50 transition hover:text-[#d5b77d]"
              >
                <FiMail size={18} className="text-[#d5b77d]" />
                Email Us
              </a>
            </div>

            {/* Social buttons */}
            <div className="mt-7 flex gap-3">
              <a
                href={`https://wa.me/91${phone}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#c29448] hover:bg-[#c29448] hover:text-white"
              >
                <FiMessageCircle size={18} />
              </a>

              <a
                href="#contact"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#c29448] hover:bg-[#c29448] hover:text-white"
              >
                <FiFacebook size={18} />
              </a>

              <a
                href="#contact"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#c29448] hover:bg-[#c29448] hover:text-white"
              >
                <FiInstagram size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Dighe Investment. All rights reserved.
          </p>

          <p className="text-xs font-medium text-[#d5b77d]">
            SMART SOLUTIONS. REAL IMPACT.
          </p>
        </div>
      </div>

      {/* BACK TO TOP BUTTON */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 15 }}
            whileHover={{ y: -5, scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#e6d2a8]/40 bg-[#191c19] text-[#e6d2a8] shadow-[0_8px_25px_rgba(0,0,0,0.2)] transition-colors hover:bg-[#a77932] hover:text-white sm:bottom-8 sm:right-8"
          >
            <FiArrowUp size={21} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
