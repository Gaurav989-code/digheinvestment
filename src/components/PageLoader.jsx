import { motion } from "framer-motion";
import { FiTrendingUp } from "react-icons/fi";

export default function PageLoader() {
  return (
    <div className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-[#faf9f6]">
      {/* Background glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute h-[350px] w-[350px] rounded-full bg-[#e8d6ae]/40 blur-[100px]"
      />

      {/* Decorative circles */}
      <div className="absolute h-[280px] w-[280px] rounded-full border border-[#c29448]/10 sm:h-[380px] sm:w-[380px]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[240px] w-[240px] rounded-full border border-dashed border-[#c29448]/30 sm:h-[320px] sm:w-[320px]"
      />

      {/* Main loader */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo animation */}
        <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          {/* Outer ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border-[2px] border-transparent border-t-[#a77932] border-r-[#e6d2a8]"
          />

          {/* Inner ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-3 rounded-full border border-[#c29448]/30"
          />

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{
              scale: [1, 1.05, 1],
              opacity: 1,
            }}
            transition={{
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
              opacity: { duration: 0.7 },
            }}
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#e5c986] via-[#b58a43] to-[#a77932] text-white shadow-[0_10px_35px_rgba(181,138,67,0.3)] sm:h-20 sm:w-20"
          >
            <FiTrendingUp size={34} strokeWidth={2} />

            <motion.span
              animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-[#fff0c4]"
            />
          </motion.div>
        </div>

        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-8 text-center"
        >
          <h1 className="font-heading text-3xl font-extrabold tracking-[-1.5px] text-[#191c19] sm:text-4xl">
            DIGHE<span className="text-[#bd9148]">.</span>
          </h1>

          <p className="mt-2 text-[10px] font-bold tracking-[5px] text-[#a77932]">
            INVESTMENT
          </p>
        </motion.div>

        {/* Loading line */}
        <div className="mt-9 h-[3px] w-44 overflow-hidden rounded-full bg-[#e9e0d0] sm:w-52">
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#a77932] via-[#e6d2a8] to-[#a77932]"
          />
        </div>

        {/* Loading text */}
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mt-5 text-[10px] font-semibold tracking-[2px] text-[#898477]"
        >
          PREPARING YOUR EXPERIENCE
        </motion.p>

        <p className="mt-10 font-heading text-xs italic text-[#a77932]/70">
          Build Your Wealth With Confidence.
        </p>
      </div>
    </div>
  );
}
