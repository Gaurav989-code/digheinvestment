import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiRefreshCw,
  FiDollarSign,
  FiCalendar,
  FiArrowUpRight,
} from "react-icons/fi";

const calculatorLinks = [
  { name: "SIP Calculator", icon: FiTrendingUp, active: true },
  { name: "Lumpsum Calculator", icon: FiDollarSign, active: false },
  { name: "FD Calculator", icon: FiCalendar, active: false },
  { name: "RD Calculator", icon: FiRefreshCw, active: false },
];

export default function Calculator() {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const months = years * 12;
  const invested = monthly * months;
  const monthlyRate = rate / 1200;

  const futureValue =
    monthlyRate === 0
      ? invested
      : monthly *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate);

  const returns = futureValue - invested;

  const format = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const reset = () => {
    setMonthly(5000);
    setRate(12);
    setYears(10);
  };

  return (
    <section id="calculator" className="bg-[#faf9f6] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#a77932]">
            Plan Your Future
          </span>

          <h2 className="mt-4 font-heading text-4xl font-semibold text-[#191c19] sm:text-5xl">
            Investment <span className="text-[#bd9148]">Calculators</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#777a73] sm:text-base">
            Explore your investment potential with our easy-to-use financial
            calculators.
          </p>
        </motion.div>

        {/* CALCULATOR NAVIGATION BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {calculatorLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.name}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <Link
                  to={item.active ? "#calculator" : "/calculators"}
                  state={{
                    calculator: item.name.split(" ")[0].toLowerCase(),
                  }}
                  className={`group flex min-h-[65px] items-center justify-center gap-2 rounded-2xl border px-3 py-4 text-center text-xs font-bold transition-all duration-300 sm:text-sm ${
                    item.active
                      ? "border-[#191c19] bg-[#191c19] text-white shadow-[0_8px_25px_rgba(25,28,25,0.12)]"
                      : "border-[#e9e1d3] bg-white text-[#55574f] hover:border-[#bd9148] hover:bg-[#f5efe4] hover:text-[#a77932]"
                  }`}
                >
                  <Icon
                    size={19}
                    className={
                      item.active ? "text-[#e6d2a8]" : "text-[#bd9148]"
                    }
                  />

                  <span>{item.name}</span>

                  {!item.active && (
                    <FiArrowUpRight
                      size={15}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* SIP CALCULATOR */}
        <div className="grid overflow-hidden rounded-[28px] border border-[#e9e1d3] bg-white shadow-[0_20px_60px_rgba(30,25,15,0.06)] lg:grid-cols-2">
          {/* INPUTS */}
          <div className="p-6 sm:p-10">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="font-heading text-xl font-bold text-[#191c19]">
                SIP Investment Details
              </h3>

              <button
                onClick={reset}
                className="flex items-center gap-2 text-xs font-semibold text-[#a77932] hover:text-[#191c19]"
              >
                <FiRefreshCw size={14} />
                Reset
              </button>
            </div>

            {/* MONTHLY INVESTMENT */}
            <div className="mb-9">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="text-sm font-semibold text-[#55574f]">
                  Monthly Investment
                </label>

                <span className="font-heading text-xl font-bold text-[#a77932]">
                  {format(monthly)}
                </span>
              </div>

              <input
                type="range"
                min="500"
                max="100000"
                step="500"
                value={monthly}
                onChange={(e) => setMonthly(Number(e.target.value))}
                className="w-full accent-[#bd9148]"
              />

              <div className="mt-2 flex justify-between text-xs text-[#999]">
                <span>₹500</span>
                <span>₹1,00,000</span>
              </div>
            </div>

            {/* EXPECTED RETURN */}
            <div className="mb-9">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="text-sm font-semibold text-[#55574f]">
                  Expected Annual Return
                </label>

                <span className="font-heading text-xl font-bold text-[#a77932]">
                  {rate}%
                </span>
              </div>

              <input
                type="range"
                min="1"
                max="30"
                step="0.5"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-[#bd9148]"
              />

              <div className="mt-2 flex justify-between text-xs text-[#999]">
                <span>1%</span>
                <span>30%</span>
              </div>
            </div>

            {/* DURATION */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="text-sm font-semibold text-[#55574f]">
                  Investment Duration
                </label>

                <span className="font-heading text-xl font-bold text-[#a77932]">
                  {years} Years
                </span>
              </div>

              <input
                type="range"
                min="1"
                max="40"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-[#bd9148]"
              />

              <div className="mt-2 flex justify-between text-xs text-[#999]">
                <span>1 Year</span>
                <span>40 Years</span>
              </div>
            </div>
          </div>

          {/* RESULTS */}
          <div className="relative overflow-hidden bg-[#191c19] p-6 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#c29448]/20" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c29448]/15 text-[#e6d2a8]">
                  <FiTrendingUp size={22} />
                </div>

                <div>
                  <p className="text-xs text-white/50">
                    Estimated Future Value
                  </p>
                  <p className="text-sm font-semibold text-[#e6d2a8]">
                    Your SIP Projection
                  </p>
                </div>
              </div>

              <motion.h3
                key={Math.round(futureValue)}
                initial={{ opacity: 0.5, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-9 break-words font-heading text-4xl font-bold text-white sm:text-5xl"
              >
                {format(futureValue)}
              </motion.h3>

              <p className="mt-2 text-sm text-white/50">
                Estimated investment value after {years} years
              </p>

              <div className="my-9 h-px bg-white/10" />

              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-white/60">Total Invested</span>
                  <span className="font-semibold">{format(invested)}</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-white/60">
                    Estimated Returns
                  </span>
                  <span className="font-semibold text-[#e6d2a8]">
                    {format(returns)}
                  </span>
                </div>
              </div>

              <div className="mt-9">
                <div className="mb-3 flex justify-between text-xs text-white/50">
                  <span>Investment Breakdown</span>
                  <span>100%</span>
                </div>

                <div className="flex h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="bg-[#c29448]"
                    style={{
                      width: `${(invested / futureValue) * 100}%`,
                    }}
                  />
                  <div className="flex-1 bg-[#e6d2a8]" />
                </div>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60">
                  <span>● Invested Amount</span>
                  <span className="text-[#e6d2a8]">● Estimated Returns</span>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-10 flex w-full items-center justify-center rounded-full bg-[#c29448] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#a77932]"
              >
                Discuss Your Investment
              </a>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-[#92938c]">
          Disclaimer: This calculator provides an illustrative estimate based on
          an assumed monthly compounding rate. Actual mutual fund returns are
          market-linked and not guaranteed.
        </p>
      </div>
    </section>
  );
}
