import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaChartLine,
  FaShieldAlt,
  FaCoins,
  FaArrowDown,
  FaHandshake,
} from "react-icons/fa";

import { FaArrowUpRightFromSquare as FaArrowUpRight } from "react-icons/fa6";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const benefits = [
  {
    icon: FaShieldAlt,
    title: "Personalised",
    subtitle: "Financial Guidance",
  },
  {
    icon: FaCoins,
    title: "Multiple Solutions",
    subtitle: "Investment & Insurance",
  },
  {
    icon: FaHandshake,
    title: "Trusted Partner",
    subtitle: "Your Financial Future",
  },
];

// Falling gold rupee coins
const fallingMoney = [
  { left: "12%", delay: 0, duration: 5.5, size: 22 },
  { left: "27%", delay: 1.8, duration: 6.5, size: 18 },
  { left: "43%", delay: 0.8, duration: 5, size: 24 },
  { left: "59%", delay: 2.5, duration: 7, size: 19 },
  { left: "74%", delay: 1.2, duration: 5.8, size: 23 },
  { left: "88%", delay: 3, duration: 6.2, size: 18 },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[760px] items-center overflow-hidden bg-[#faf8f2] pt-24 pb-16 sm:min-h-[800px] sm:pt-28 lg:min-h-[820px] lg:pt-28 lg:pb-20"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-[#e8d6ae]/30 blur-[130px]"
        />

        <motion.div
          animate={{
            x: [0, -25, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#d9bd83]/20 blur-[140px]"
        />
      </div>

      {/* GRID BACKGROUND */}
      <div className="hero-grid pointer-events-none absolute inset-0 -z-20 opacity-25" />

      {/* MAIN CONTAINER */}
      <div className="relative mx-auto w-full max-w-[1450px] px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 xl:gap-14">
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-20 w-full max-w-[650px]"
          >
            {/* BADGE */}
            <motion.div variants={itemVariants}>
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#e5d8bd] bg-white/85 px-4 py-2.5 shadow-sm backdrop-blur-xl">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#e5c986] to-[#a77932] text-white">
                  <FaChartLine size={15} />
                </span>

                <span className="text-[10px] font-extrabold tracking-[1.5px] text-[#806b46] sm:text-xs">
                  YOUR FINANCIAL JOURNEY STARTS HERE
                </span>

                <span className="h-2 w-2 rounded-full bg-[#c29448] shadow-[0_0_12px_#c29448]" />
              </div>
            </motion.div>

            {/* MAIN HEADING */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-[47px] font-extrabold leading-[1.08] tracking-[-2.5px] text-[#191c19] sm:text-[60px] lg:text-[70px] xl:text-[80px] xl:tracking-[-4px]"
            >
              Build Your
              <br />
              Wealth With
              <br />
              <span className="bg-gradient-to-r from-[#a77932] via-[#d7aa58] to-[#b58a43] bg-clip-text text-transparent">
                Confidence.
              </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-[550px] text-sm leading-8 text-[#777a73] sm:text-base lg:text-[17px]"
            >
              Make smarter financial decisions with personalised investment
              planning, insurance guidance and a trusted partner for your
              financial future.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="/#contact"
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="group flex items-center gap-4 rounded-full bg-[#191c19] px-6 py-4 text-sm font-extrabold text-white shadow-[0_10px_35px_rgba(25,28,25,0.16)] transition-colors duration-300 hover:bg-[#b58a43] sm:px-8"
              >
                Start Your Journey
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                  <FaArrowRight size={12} />
                </span>
              </motion.a>

              <motion.a
                href="/#services"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                className="group flex items-center gap-3 rounded-full border border-[#c9b58e] bg-white/70 px-6 py-4 text-sm font-bold text-[#191c19] backdrop-blur-md transition-all duration-300 hover:border-[#191c19] hover:bg-[#191c19] hover:text-white sm:px-8"
              >
                Explore Services
                <FaArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.a>
            </motion.div>

            {/* TRUST INFORMATION */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5 border-t border-[#dfd4bf] pt-6 sm:gap-x-8"
            >
              {benefits.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`flex items-center gap-3 ${
                      index > 0 ? "border-l border-[#ddcfb2] pl-5 sm:pl-6" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0e5ce] text-[#b58a43]">
                      <Icon size={17} />
                    </div>

                    <div>
                      <p className="text-[12px] font-extrabold text-[#191c19]">
                        {item.title}
                      </p>

                      <p className="mt-1 text-[10px] text-[#777a73]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              x: 45,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 1.1,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative h-[390px] w-full sm:h-[480px] lg:h-[550px] xl:h-[600px]"
          >
            {/* IMAGE CONTAINER */}
            <div className="absolute inset-0 overflow-hidden rounded-[28px] border border-[#e8dfce] shadow-[0_25px_70px_rgba(75,57,25,0.12)] lg:rounded-l-[45px] lg:rounded-r-[12px]">
              <motion.img
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 2,
                  ease: "easeOut",
                }}
                src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1600&q=90"
                alt="Financial growth and investment planning"
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#2c2418]/40 via-transparent to-transparent" />

              <div className="absolute inset-0 bg-gradient-to-r from-[#faf8f2]/15 via-transparent to-transparent" />

              {/* FALLING GOLD RUPEE COINS */}
              <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
                {fallingMoney.map((coin, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      top: "-12%",
                      opacity: 0,
                      rotate: 0,
                    }}
                    animate={{
                      top: "112%",
                      opacity: [0, 0.9, 0.85, 0],
                      rotate: [0, 180, 360],
                      x: [0, 12, -8, 0],
                    }}
                    transition={{
                      top: {
                        duration: coin.duration,
                        delay: coin.delay,
                        repeat: Infinity,
                        ease: "linear",
                      },
                      opacity: {
                        duration: coin.duration,
                        delay: coin.delay,
                        repeat: Infinity,
                        times: [0, 0.15, 0.75, 1],
                        ease: "linear",
                      },
                      rotate: {
                        duration: coin.duration,
                        delay: coin.delay,
                        repeat: Infinity,
                        ease: "linear",
                      },
                      x: {
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      },
                    }}
                    style={{
                      left: coin.left,
                      position: "absolute",
                    }}
                    className="flex items-center justify-center"
                  >
                    <div
                      style={{
                        width: coin.size + 12,
                        height: coin.size + 12,
                      }}
                      className="flex items-center justify-center rounded-full border border-[#f5d88f]/70 bg-gradient-to-br from-[#ffe9a8] via-[#d5a746] to-[#a77932] text-[#79551c] shadow-[0_4px_15px_rgba(181,138,67,0.3)]"
                    >
                      <span className="text-xs font-extrabold">₹</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* IMAGE MESSAGE */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.8,
                }}
                className="absolute left-7 top-8 z-20 sm:left-10 sm:top-12 lg:left-12 lg:top-12"
              >
                <p className="font-heading text-[27px] font-semibold italic leading-[1.2] text-[#25251e] sm:text-[34px] lg:text-[39px]">
                  Plan Today.
                  <br />
                  Secure Tomorrow.
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: 128 }}
                  transition={{
                    delay: 1.2,
                    duration: 0.8,
                  }}
                  className="mt-4 h-[3px] -rotate-6 rounded-full bg-gradient-to-r from-[#a77932] to-[#e5c88b]"
                />
              </motion.div>
            </div>

            {/* FLOATING CARD */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, -8, 0],
              }}
              transition={{
                opacity: { duration: 0.8, delay: 1 },
                x: { duration: 0.8, delay: 1 },
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                },
              }}
              className="absolute bottom-7 left-5 z-20 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-4 shadow-[0_15px_45px_rgba(0,0,0,0.14)] backdrop-blur-xl sm:bottom-10 sm:left-9 sm:px-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3e8d0] text-[#b58a43]">
                <FaChartLine size={21} />
              </div>

              <div>
                <p className="text-[10px] text-[#88877e]">
                  Your Financial Future
                </p>

                <p className="mt-1 font-heading text-sm font-extrabold text-[#191c19]">
                  Start Planning Today
                </p>
              </div>
            </motion.div>

            {/* DECORATIVE CIRCLE */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -bottom-7 -right-7 -z-10 hidden h-32 w-32 rounded-full border border-[#d9bd80]/60 lg:block"
            />
          </motion.div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.a
        href="/#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#9a8868] transition-colors hover:text-[#b58a43] sm:flex"
      >
        <span className="text-[9px] font-bold tracking-[3px]">
          SCROLL TO EXPLORE
        </span>

        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <FaArrowDown size={13} />
        </motion.span>
      </motion.a>
    </section>
  );
};

export default Hero;
