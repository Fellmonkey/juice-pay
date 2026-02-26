"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { TrendingUp, Shield, Gamepad2, PiggyBank } from "lucide-react";
import { GlassCard } from "./ui/GlassCard";

const features = [
  {
    icon: TrendingUp,
    title: "Real Investments",
    description:
      "Trade real stocks and ETFs with fractional shares. Start with just $1 and build your portfolio.",
    gradient: "from-juice-lime to-juice-green",
    shadowColor: "rgba(34,197,94,0.2)",
  },
  {
    icon: Shield,
    title: "Parent Approved",
    description:
      "Full parental controls and oversight. Set spending limits, approve trades, and track activity.",
    gradient: "from-juice-purple to-juice-violet",
    shadowColor: "rgba(139,92,246,0.2)",
  },
  {
    icon: Gamepad2,
    title: "Learn by Playing",
    description:
      "Gamified lessons, challenges, and rewards. Earn badges as you master investing concepts.",
    gradient: "from-juice-orange to-juice-amber",
    shadowColor: "rgba(249,115,22,0.2)",
  },
  {
    icon: PiggyBank,
    title: "Smart Savings",
    description:
      "Auto-save spare change, set savings goals, and earn interest. Make every penny count.",
    gradient: "from-juice-pink to-juice-rose",
    shadowColor: "rgba(236,72,153,0.2)",
  },
];

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="relative py-24 px-6" ref={ref}>
      {/* Subtle background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-juice-lime/5 via-juice-purple/5 to-juice-pink/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-900">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-juice-purple to-juice-pink bg-clip-text text-transparent">
              start investing
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            Built for teens, approved by parents. All the tools to learn
            investing safely.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="h-full group">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  style={{
                    boxShadow: `0 8px 24px ${feature.shadowColor}`,
                  }}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-heading font-bold text-lg text-slate-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
