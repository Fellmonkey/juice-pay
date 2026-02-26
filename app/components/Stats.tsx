"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

const stats = [
  { value: "50K+", label: "Young Investors" },
  { value: "$2M+", label: "Total Invested" },
  { value: "4.9", label: "App Store Rating" },
  { value: "200+", label: "Learning Modules" },
];

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-16 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              className="text-center"
            >
              <div className="font-heading font-extrabold text-4xl md:text-5xl bg-gradient-to-r from-juice-green to-juice-purple bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-slate-500 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
