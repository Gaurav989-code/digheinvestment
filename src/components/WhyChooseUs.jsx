import { motion } from "framer-motion";
import {
  FiUsers,
  FiTrendingUp,
  FiShield,
  FiHeart,
  FiMapPin,
  FiMessageCircle,
  FiCheckCircle,
  FiTarget,
  FiArrowUpRight,
} from "react-icons/fi";

const reasons = [
  {
    icon: FiUsers,
    number: "01",
    title: "Personal Financial Guidance",
    description:
      "We take time to understand your financial goals and help you explore suitable investment and savings options.",
  },
  {
    icon: FiTrendingUp,
    number: "02",
    title: "Investment Assistance",
    description:
      "Get guidance on mutual funds, SIPs and traditional savings options to make informed financial decisions.",
  },
  {
    icon: FiShield,
    number: "03",
    title: "Insurance Support",
    description:
      "Explore life, health and general insurance options to understand the protection available for you and your family.",
  },
  {
    icon: FiHeart,
    number: "04",
    title: "Customer-Focused Service",
    description:
      "Every customer matters. We focus on understanding individual requirements and providing attentive assistance.",
  },
  {
    icon: FiMapPin,
    number: "05",
    title: "Local Presence in Sangamner",
    description:
      "Convenient local access for financial discussions, policy-related assistance and personal consultations.",
  },
  {
    icon: FiMessageCircle,
    number: "06",
    title: "Clear Communication",
    description:
      "We believe in explaining financial options, important details and processes in a simple and understandable way.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-[#191c19] py-20 sm:py-24 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-[#c29448]/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-[#c29448]/10" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#c29448]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#c29448]" />
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#d5b77d]">
              The Dighe Difference
            </span>
            <span className="h-px w-10 bg-[#c29448]" />
          </div>

          <h2 className="font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Why Choose
            <span className="block text-[#d5b77d]">Dighe Investment?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/55 sm:text-base">
            Financial decisions deserve the right attention. We aim to make your
            financial journey easier through personal guidance, accessible
            services and clear communication.
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {reasons.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.035] p-7 transition-all duration-300 hover:border-[#c29448]/50 hover:bg-white/[0.07] sm:p-8"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#c29448]/25 bg-[#c29448]/10 text-[#d5b77d] transition-all duration-300 group-hover:bg-[#c29448] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="font-heading text-3xl font-semibold text-white/10 transition-colors group-hover:text-[#c29448]/40">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/50">
                  {item.description}
                </p>

                <div className="mt-7 h-px w-full bg-white/10 transition-colors group-hover:bg-[#c29448]/40" />

                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#d5b77d]">
                  <FiCheckCircle size={15} />
                  Customer-focused approach
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#a77932] to-[#e6d2a8] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col items-center justify-between gap-7 rounded-[24px] border border-[#c29448]/20 bg-[#c29448]/[0.07] p-7 sm:p-10 lg:flex-row"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#c29448]/15 text-[#d5b77d]">
              <FiTarget size={23} />
            </div>

            <div>
              <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">
                Let's understand your financial goals.
              </h3>
              <p className="mt-2 text-sm leading-7 text-white/50">
                Connect with Dighe Investment for a personal discussion about
                your investment and insurance requirements.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="group flex shrink-0 items-center gap-3 rounded-full bg-[#c29448] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#a77932]"
          >
            Talk to Us
            <FiArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
