import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiTrendingUp,
  FiDollarSign,
  FiCalendar,
  FiRefreshCw,
  FiArrowUpRight,
} from "react-icons/fi";

const calculators = [
  { id: "sip", name: "SIP Calculator", icon: FiTrendingUp },
  { id: "lumpsum", name: "Lumpsum", icon: FiDollarSign },
  { id: "fd", name: "FD Calculator", icon: FiCalendar },
  { id: "rd", name: "RD Calculator", icon: FiRefreshCw },
];

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

function Field({
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix = "",
  prefix = "₹",
}) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between gap-3">
        <label className="text-sm font-semibold text-[#55574f]">{label}</label>
        <span className="font-heading text-lg font-bold text-[#a77932]">
          {prefix}
          {value.toLocaleString("en-IN")}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer accent-[#bd9148]"
      />
      <div className="mt-2 flex justify-between text-xs text-[#999]">
        <span>
          {prefix}
          {min.toLocaleString("en-IN")}
          {suffix}
        </span>
        <span>
          {prefix}
          {max.toLocaleString("en-IN")}
          {suffix}
        </span>
      </div>
    </div>
  );
}

function Results({
  invested,
  returns,
  total,
  title = "Estimated Maturity Value",
}) {
  const safeTotal = Math.max(total, 0);
  const investedPercent =
    safeTotal > 0 ? Math.min(100, (invested / safeTotal) * 100) : 0;

  return (
    <div className="relative overflow-hidden bg-[#191c19] p-6 text-white sm:p-9">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#c29448]/20" />

      <div className="relative">
        <p className="text-sm text-white/55">{title}</p>
        <motion.h3
          key={Math.round(total)}
          initial={{ opacity: 0.5, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 break-words font-heading text-4xl font-bold text-white sm:text-5xl"
        >
          {currency(total)}
        </motion.h3>

        <div className="my-9 h-px bg-white/10" />

        <div className="space-y-5">
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-white/60">Invested Amount</span>
            <strong>{currency(invested)}</strong>
          </div>
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-white/60">Estimated Returns</span>
            <strong className="text-[#e6d2a8]">{currency(returns)}</strong>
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
              style={{ width: `${investedPercent}%` }}
            />
            <div className="flex-1 bg-[#e6d2a8]" />
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/60">
            <span>● Invested Amount</span>
            <span className="text-[#e6d2a8]">● Estimated Returns</span>
          </div>
        </div>

        <a
          href="#contact"
          className="mt-9 flex items-center justify-center gap-2 rounded-full bg-[#c29448] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#a77932]"
        >
          Discuss Your Investment <FiArrowUpRight size={17} />
        </a>
      </div>
    </div>
  );
}

function SIPCalculator() {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const months = years * 12;
  const invested = monthly * months;
  const r = rate / 1200;
  const total =
    r === 0
      ? invested
      : monthly * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);

  return (
    <>
      <Field
        label="Monthly Investment"
        value={monthly}
        onChange={setMonthly}
        min={500}
        max={100000}
        step={500}
      />
      <Field
        label="Expected Annual Return"
        value={rate}
        onChange={setRate}
        min={1}
        max={30}
        step={0.5}
        suffix="%"
        prefix=""
      />
      <Field
        label="Investment Duration"
        value={years}
        onChange={setYears}
        min={1}
        max={40}
        step={1}
        suffix=" Years"
        prefix=""
      />
      <Results invested={invested} returns={total - invested} total={total} />
    </>
  );
}

function LumpsumCalculator() {
  const [amount, setAmount] = useState(100000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const total = amount * Math.pow(1 + rate / 100, years);

  return (
    <>
      <Field
        label="One-time Investment"
        value={amount}
        onChange={setAmount}
        min={5000}
        max={10000000}
        step={5000}
      />
      <Field
        label="Expected Annual Return"
        value={rate}
        onChange={setRate}
        min={1}
        max={30}
        step={0.5}
        suffix="%"
        prefix=""
      />
      <Field
        label="Investment Duration"
        value={years}
        onChange={setYears}
        min={1}
        max={40}
        step={1}
        suffix=" Years"
        prefix=""
      />
      <Results invested={amount} returns={total - amount} total={total} />
    </>
  );
}

function FDCalculator() {
  const [amount, setAmount] = useState(100000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(5);
  const [frequency, setFrequency] = useState(4);

  const total =
    amount * Math.pow(1 + rate / (100 * frequency), frequency * years);

  return (
    <>
      <Field
        label="Deposit Amount"
        value={amount}
        onChange={setAmount}
        min={5000}
        max={10000000}
        step={5000}
      />
      <Field
        label="Annual Interest Rate"
        value={rate}
        onChange={setRate}
        min={1}
        max={15}
        step={0.25}
        suffix="%"
        prefix=""
      />
      <Field
        label="Deposit Duration"
        value={years}
        onChange={setYears}
        min={1}
        max={10}
        step={1}
        suffix=" Years"
        prefix=""
      />

      <div className="mb-8">
        <label className="mb-3 block text-sm font-semibold text-[#55574f]">
          Compounding Frequency
        </label>
        <select
          value={frequency}
          onChange={(e) => setFrequency(Number(e.target.value))}
          className="w-full rounded-xl border border-[#e9e1d3] bg-[#faf9f6] px-4 py-3 text-sm text-[#191c19] outline-none focus:border-[#bd9148]"
        >
          <option value={1}>Yearly</option>
          <option value={2}>Half-yearly</option>
          <option value={4}>Quarterly</option>
          <option value={12}>Monthly</option>
        </select>
      </div>

      <Results invested={amount} returns={total - amount} total={total} />
    </>
  );
}

function RDCalculator() {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(5);

  const months = years * 12;
  const invested = monthly * months;
  const r = rate / 1200;
  const total =
    r === 0 ? invested : monthly * ((Math.pow(1 + r, months) - 1) / r);

  return (
    <>
      <Field
        label="Monthly Deposit"
        value={monthly}
        onChange={setMonthly}
        min={500}
        max={100000}
        step={500}
      />
      <Field
        label="Annual Interest Rate"
        value={rate}
        onChange={setRate}
        min={1}
        max={15}
        step={0.25}
        suffix="%"
        prefix=""
      />
      <Field
        label="Deposit Duration"
        value={years}
        onChange={setYears}
        min={1}
        max={10}
        step={1}
        suffix=" Years"
        prefix=""
      />
      <Results invested={invested} returns={total - invested} total={total} />
    </>
  );
}

export default function Calculators() {
  const [active, setActive] = useState("sip");

  const activeCalculator = {
    sip: SIPCalculator,
    lumpsum: LumpsumCalculator,
    fd: FDCalculator,
    rd: RDCalculator,
  }[active];

  const ActiveCalculator = activeCalculator;

  return (
    <main className="min-h-screen bg-[#faf9f6] pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1150px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#a77932]">
            Smart Financial Tools
          </span>
          <h1 className="mt-4 font-heading text-4xl font-semibold text-[#191c19] sm:text-5xl">
            Investment <span className="text-[#bd9148]">Calculators</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#777a73] sm:text-base">
            Explore investment estimates and plan your savings with our
            easy-to-use financial calculators.
          </p>
        </motion.div>

        {/* Calculator tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {calculators.map((item) => {
            const Icon = item.icon;
            const selected = active === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={`flex items-center gap-2 rounded-full border px-4 py-3 text-xs font-semibold transition-all sm:px-5 sm:text-sm ${
                  selected
                    ? "border-[#191c19] bg-[#191c19] text-white shadow-lg"
                    : "border-[#e5dccb] bg-white text-[#55574f] hover:border-[#bd9148] hover:text-[#a77932]"
                }`}
              >
                <Icon size={16} />
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Calculator panel */}
        <div className="overflow-hidden rounded-[26px] border border-[#e9e1d3] bg-white shadow-[0_20px_60px_rgba(30,25,15,0.06)]">
          <div className="grid lg:grid-cols-2">
            <div className="p-6 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.25 }}
                >
                  <h2 className="mb-9 font-heading text-2xl font-bold text-[#191c19]">
                    {calculators.find((item) => item.id === active).name}
                  </h2>
                  <ActiveCalculator />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="bg-[#191c19] p-6 text-white sm:p-10">
              <div className="mb-5">
                <span className="text-xs font-bold uppercase tracking-[2px] text-[#d5b77d]">
                  Plan With Clarity
                </span>
                <h3 className="mt-3 font-heading text-3xl font-semibold">
                  Understand your investment potential.
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/60">
                  Adjust the values to explore different investment scenarios
                  and estimated outcomes.
                </p>
              </div>
              <div className="mt-9 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-[#e6d2a8]">
                  A quick reminder
                </p>
                <p className="mt-2 text-sm leading-7 text-white/60">
                  These calculations are illustrative estimates. Actual returns
                  and bank deposit terms may vary.
                </p>
              </div>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#e6d2a8] hover:text-white"
              >
                Talk to our team <FiArrowUpRight />
              </a>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-[#92938c]">
          Disclaimer: Results are estimates and are not guaranteed. SIP and
          lumpsum returns are market-linked. FD and RD calculations use assumed
          interest and compounding conventions; actual bank terms, taxes and
          payout methods may differ. PPF and other tax rules are not included in
          these calculators.
        </p>
      </div>
    </main>
  );
}
