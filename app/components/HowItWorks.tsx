"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Download, Wallet, TrendingUp, Gift } from "lucide-react";

const steps = [
  {
    icon: Download,
    number: "01",
    title: "Download & Sign Up",
    description:
      "Create your account in 2 minutes. A parent links their account for approval.",
    gradient: "from-juice-lime to-juice-green",
  },
  {
    icon: Wallet,
    number: "02",
    title: "Add Pocket Money",
    description:
      "Transfer allowance or birthday money. Set up auto-save from spare change.",
    gradient: "from-juice-purple to-juice-violet",
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "Start Investing",
    description:
      "Choose from curated stocks and ETFs. Our AI suggests investments matching your goals.",
    gradient: "from-juice-orange to-juice-amber",
  },
  {
    icon: Gift,
    number: "04",
    title: "Earn Rewards",
    description:
      "Complete lessons, hit milestones, and earn real stock rewards. Learning pays off!",
    gradient: "from-juice-pink to-juice-rose",
  },
];

export function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="relative py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-900">
            Start in{" "}
            <span className="bg-gradient-to-r from-juice-orange to-juice-amber bg-clip-text text-transparent">
              4 easy steps
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            From zero to investor in less time than it takes to finish a juice
            box.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[3.75rem] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-juice-lime via-juice-purple to-juice-pink opacity-20" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center group"
            >
              {/* Icon box */}
              <motion.div
                className={`w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-6 shadow-lg cursor-pointer relative overflow-hidden`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Glossy */}
                <div
                  className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-3xl pointer-events-none"
                  style={{ height: "50%" }}
                />
                <step.icon className="w-9 h-9 text-white relative z-10" />
              </motion.div>

              <span className="font-heading font-bold text-xs text-slate-400 uppercase tracking-widest">
                Step {step.number}
              </span>
              <h3 className="font-heading font-bold text-lg text-slate-800 mt-1 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
