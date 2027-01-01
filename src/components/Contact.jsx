import { motion } from "framer-motion";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiArrowUpRight,
  FiMessageCircle,
  FiNavigation,
} from "react-icons/fi";

const address =
  "13B, Second Floor, Top Ten Imperial Building, Near Market Yard, Pune Nashik Highway, Ganesh Nagar, Sangamner, Maharashtra 422605";

const phoneNumbers = ["9822559709", "9359088846"];

const mapUrl =
  "https://www.google.com/maps?q=13B+Second+Floor+Top+Ten+Imperial+Building+Near+Market+Yard+Ganesh+Nagar+Sangamner+Maharashtra+422605&output=embed";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#faf9f6] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#e6d2a8]/20 blur-[110px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-14 max-w-2xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#c29448]" />
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#a77932]">
              Get In Touch
            </span>
          </div>

          <h2 className="font-heading text-4xl font-semibold leading-tight text-[#191c19] sm:text-5xl lg:text-6xl">
            Let's Start a
            <span className="block text-[#bd9148]">Conversation.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-8 text-[#777a73] sm:text-base">
            Have questions about investments, SIPs or insurance? Connect with
            Dighe Investment for personal assistance.
          </p>
        </motion.div>

        {/* Main grid */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[26px] bg-[#191c19] p-7 text-white sm:p-9"
          >
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#d5b77d]">
              Contact Information
            </span>

            <h3 className="mt-5 font-heading text-3xl font-semibold">
              We're Here to Help.
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/55">
              Visit our office or get in touch with our team to discuss your
              financial requirements.
            </p>

            {/* Address */}
            <div className="mt-10 flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c29448]/15 text-[#d5b77d]">
                <FiMapPin size={21} />
              </div>

              <div>
                <h4 className="font-semibold text-white">Our Office</h4>
                <p className="mt-2 text-sm leading-7 text-white/55">
                  {address}
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=13B+Second+Floor+Top+Ten+Imperial+Building+Ganesh+Nagar+Sangamner+422605"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#d5b77d] hover:text-white"
                >
                  Get Directions <FiArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="my-7 h-px bg-white/10" />

            {/* Phone */}
            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c29448]/15 text-[#d5b77d]">
                <FiPhone size={20} />
              </div>

              <div>
                <h4 className="font-semibold text-white">Call Us</h4>

                {phoneNumbers.map((number) => (
                  <a
                    key={number}
                    href={`tel:+91${number}`}
                    className="mt-2 block text-sm text-white/55 transition hover:text-[#d5b77d]"
                  >
                    +91 {number}
                  </a>
                ))}
              </div>
            </div>

            <div className="my-7 h-px bg-white/10" />

            {/* Consultation */}
            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c29448]/15 text-[#d5b77d]">
                <FiClock size={20} />
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Office Consultation
                </h4>
                <p className="mt-2 text-sm leading-7 text-white/55">
                  Contact us to confirm available consultation timings before
                  visiting.
                </p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/91${phoneNumbers[0]}?text=${encodeURIComponent(
                "Hello Dighe Investment, I would like to enquire about your financial services.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-10 flex items-center justify-center gap-3 rounded-full bg-[#c29448] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#a77932]"
            >
              <FiMessageCircle size={19} />
              Connect on WhatsApp
              <FiArrowUpRight size={17} />
            </a>
          </motion.div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex min-h-[450px] flex-col overflow-hidden rounded-[26px] border border-[#e9e1d3] bg-white p-3 shadow-[0_15px_45px_rgba(30,25,15,0.06)] sm:min-h-[550px] sm:p-4"
          >
            <div className="flex items-center justify-between gap-3 px-3 py-4">
              <div>
                <h3 className="font-heading text-lg font-bold text-[#191c19]">
                  Find Our Office
                </h3>
                <p className="mt-1 text-xs text-[#777a73]">
                  Ganesh Nagar, Sangamner
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5efe4] text-[#a77932]">
                <FiNavigation size={19} />
              </div>
            </div>

            <div className="relative min-h-[380px] flex-1 overflow-hidden rounded-[19px] bg-[#eeeae1]">
              <iframe
                title="Dighe Investment office location in Sangamner"
                src={mapUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  position: "absolute",
                  inset: 0,
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-4">
              <p className="text-xs text-[#777a73]">
                Dighe Investment · Sangamner
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=13B+Second+Floor+Top+Ten+Imperial+Building+Ganesh+Nagar+Sangamner+422605"
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#a77932] hover:text-[#191c19]"
              >
                Open Map <FiArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
