import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiRepeat,
  FiShield,
  FiHeart,
  FiHome,
  FiArrowUpRight,
  FiCheck,
} from "react-icons/fi";

import { TfiCar as FiCar } from "react-icons/tfi";

const services = [
  {
    number: "01",
    icon: FiTrendingUp,
    title: "Investment Planning",
    description:
      "Explore investment options and savings strategies based on your financial goals and requirements.",
    points: [
      "Investment guidance",
      "Traditional savings options",
      "Financial goal discussions",
    ],
  },
  {
    number: "02",
    icon: FiRepeat,
    title: "Mutual Funds & SIPs",
    description:
      "Get guidance on mutual fund investments and systematic investment plans to understand available options.",
    points: [
      "Mutual fund guidance",
      "SIP planning assistance",
      "Investment option discussions",
    ],
  },
  {
    number: "03",
    icon: FiShield,
    title: "Life Insurance",
    description:
      "Understand life and term insurance options to explore financial protection for your family.",
    points: [
      "Life insurance guidance",
      "Term insurance options",
      "Policy information",
    ],
  },
  {
    number: "04",
    icon: FiHeart,
    title: "Health Insurance",
    description:
      "Explore medical insurance options, including policies with cashless hospitalisation facilities.",
    points: [
      "Mediclaim guidance",
      "Cashless policy options",
      "Health cover information",
    ],
  },
  {
    number: "05",
    icon: FiHome,
    title: "Traditional Savings",
    description:
      "Get information about recurring deposits, post-office savings and other traditional investment options.",
    points: ["Recurring deposits", "Post-office options", "Savings guidance"],
  },
  {
    number: "06",
    icon: FiCar,
    title: "General Insurance",
    description:
      "Get assistance understanding vehicle and other general insurance policy options.",
    points: [
      "Vehicle insurance",
      "General insurance",
      "Policy-related assistance",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#e6d2a8]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-[#c29448]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#c29448]" />
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#a77932]">
              What We Offer
            </span>
            <span className="h-px w-10 bg-[#c29448]" />
          </div>

          <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-[#191c19] sm:text-5xl lg:text-6xl">
            Financial Services
            <span className="block text-[#bd9148]">For Your Needs.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#777a73] sm:text-lg">
            From investment guidance to insurance assistance, explore financial
            services with personal attention and clear communication.
          </p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                variants={cardVariants}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden rounded-[22px] border border-[#e9e1d3] bg-[#faf9f6] p-7 transition-all duration-300 hover:border-[#c29448]/60 hover:bg-white hover:shadow-[0_18px_45px_rgba(30,25,15,0.08)] sm:p-8"
              >
                {/* Card number */}
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f0e7d7] text-[#a77932] transition-all duration-300 group-hover:bg-[#bd9148] group-hover:text-white">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <span className="font-heading text-3xl font-semibold text-[#e5dccb] transition-colors group-hover:text-[#c29448]/50">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-[#191c19] sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-[76px] text-sm leading-7 text-[#777a73]">
                  {service.description}
                </p>

                <div className="my-6 h-px w-full bg-[#e8dfce]" />

                <ul className="space-y-3">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 text-sm font-medium text-[#45483f]"
                    >
                      <FiCheck size={17} className="shrink-0 text-[#bd9148]" />
                      {point}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#a77932] transition-all duration-300 group-hover:gap-4"
                >
                  Enquire Now
                  <FiArrowUpRight size={18} />
                </a>

                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#a77932] to-[#e6d2a8] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Consultation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 overflow-hidden rounded-[26px] bg-[#191c19] px-7 py-10 sm:px-12 sm:py-12 lg:flex lg:items-center lg:justify-between"
        >
          <div className="pointer-events-none absolute -right-10 -top-28 h-72 w-72 rounded-full border border-[#c29448]/20" />
          <div className="pointer-events-none absolute -right-2 -top-20 h-56 w-56 rounded-full border border-[#c29448]/20" />

          <div className="relative max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#d5b77d]">
              Let's Discuss Your Goals
            </span>

            <h3 className="mt-4 font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Looking for financial guidance?
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/60 sm:text-base">
              Connect with Dighe Investment for a personal discussion about
              available investment and insurance options.
            </p>
          </div>

          <a
            href="#contact"
            className="group relative mt-8 inline-flex shrink-0 items-center gap-4 rounded-full bg-[#c29448] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#a77932] lg:mt-0"
          >
            Get in Touch
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
              <FiArrowUpRight size={17} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
