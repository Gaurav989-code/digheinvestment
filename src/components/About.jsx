import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiTrendingUp,
  FiShield,
  FiTarget,
  FiUsers,
} from "react-icons/fi";

const highlights = [
  {
    icon: FiTrendingUp,
    title: "Investment Guidance",
    description:
      "Guidance on mutual funds, SIPs, recurring deposits and traditional savings options.",
  },
  {
    icon: FiShield,
    title: "Insurance Support",
    description:
      "Life, health and general insurance guidance to help you understand protection options.",
  },
  {
    icon: FiTarget,
    title: "Financial Planning",
    description:
      "Practical financial discussions based on your goals, priorities and future needs.",
  },
  {
    icon: FiUsers,
    title: "Personal Attention",
    description:
      "Individual consultations with a focus on understanding every customer's requirements.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#faf9f6] py-20 sm:py-24 lg:py-32"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#e6d2a8]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#c29448]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-14 max-w-2xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#c29448]" />
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#a77932]">
              About Dighe Investment
            </span>
          </div>

          <h2 className="font-heading text-4xl font-semibold leading-[1.12] tracking-tight text-[#191c19] sm:text-5xl lg:text-6xl">
            Your Financial
            <span className="block text-[#bd9148]">Journey Matters.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#777a73] sm:text-lg">
            Thoughtful financial guidance, investment planning and insurance
            support to help individuals and families make more informed
            financial decisions.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Visual panel */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative min-h-[420px] overflow-hidden rounded-[28px] bg-[#191c19] sm:min-h-[510px]">
              <img
                src="https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=1200&q=85"
                alt="Professional financial planning workspace"
                className="absolute inset-0 h-full w-full object-cover opacity-65"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#191c19] via-[#191c19]/30 to-transparent" />

              <div className="absolute bottom-0 left-0 p-7 sm:p-10">
                <span className="mb-4 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
                  DIGHE INVESTMENT · SANGAMNER
                </span>

                <h3 className="max-w-md font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Building financial confidence through guidance.
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">
                  Helping people explore investment and insurance options with
                  personal attention.
                </p>
              </div>
            </div>

            {/* Floating experience card */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 right-4 rounded-2xl border border-[#e9dfcc] bg-white p-5 shadow-[0_15px_45px_rgba(30,25,15,0.12)] sm:-right-5 sm:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#a77932]">
                Our approach
              </p>
              <p className="mt-2 font-heading text-xl font-semibold text-[#191c19]">
                Trust & Guidance
              </p>
              <p className="mt-1 text-xs text-[#777a73]">
                Personal financial support
              </p>
            </motion.div>
          </motion.div>

          {/* About content */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="pt-5 lg:pt-0"
          >
            <span className="text-sm font-semibold text-[#bd9148]">
              Who We Are
            </span>

            <h3 className="mt-4 font-heading text-3xl font-semibold leading-tight text-[#191c19] sm:text-4xl">
              Financial guidance built around your needs.
            </h3>

            <p className="mt-6 text-[15px] leading-8 text-[#777a73]">
              Dighe Investment is a financial planning and insurance advisory
              business based in Sangamner, Maharashtra, with a long-standing
              local presence.
            </p>

            <p className="mt-4 text-[15px] leading-8 text-[#777a73]">
              Led by financial advisor Sanjay Dighe, we assist individuals and
              families in exploring investment opportunities, savings options
              and insurance solutions. Our focus is on understanding customer
              requirements and providing practical guidance.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Mutual funds and SIP guidance",
                "Life and health insurance assistance",
                "Traditional savings and investment options",
                "Personal financial consultations",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <FiCheckCircle
                    className="shrink-0 text-[#bd9148]"
                    size={19}
                  />
                  <span className="text-sm font-medium text-[#343830] sm:text-base">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-4 rounded-full bg-[#191c19] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#a77932]"
            >
              Connect With Us
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
                <FiArrowUpRight size={17} />
              </span>
            </a>
          </motion.div>
        </div>

        {/* Philosophy */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-24 border-t border-[#e8dfce] pt-16"
        >
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#a77932]">
              What We Believe
            </span>
            <h3 className="mt-4 font-heading text-3xl font-semibold text-[#191c19] sm:text-4xl">
              Our Approach to Financial Guidance
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#777a73] sm:text-base">
              We believe financial decisions deserve attention, understanding
              and clear communication.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -7 }}
                  className="group rounded-2xl border border-[#e9e1d3] bg-white p-6 transition-all duration-300 hover:border-[#c29448]/50 hover:shadow-[0_15px_40px_rgba(30,25,15,0.07)]"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5efe4] text-[#a77932] transition-colors group-hover:bg-[#bd9148] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h4 className="font-heading text-lg font-bold text-[#191c19]">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#777a73]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
