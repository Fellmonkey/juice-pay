"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  useSpring,
} from "motion/react";
import { ArrowRight, Zap } from "lucide-react";

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const bgX = useSpring(useTransform(mouseX, [0, 1], [-20, 20]), {
    stiffness: 50,
    damping: 20,
  });
  const bgY = useSpring(useTransform(mouseY, [0, 1], [-20, 20]), {
    stiffness: 50,
    damping: 20,
  });

  function handleMouseMove(e: React.MouseEvent) {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <section className="py-24 px-6" ref={ref}>
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto relative rounded-[2rem] overflow-hidden"
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-juice-lime via-juice-green to-juice-emerald" />

        {/* Floating blobs */}
        <motion.div
          className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl"
          style={{ x: bgX, y: bgY }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-48 h-48 bg-juice-amber/20 rounded-full blur-2xl"
          style={{ x: bgX, y: bgY }}
        />

        {/* Glossy overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent pointer-events-none"
          style={{ height: "45%" }}
        />

        {/* Content */}
        <div className="relative z-10 py-16 px-8 md:px-16 text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-6"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Zap className="w-4 h-4 text-white" />
            <span className="text-sm font-semibold text-white">
              Limited: First 1,000 users get bonus stocks
            </span>
          </motion.div>

          <h2 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            Ready to grow
            <br />
            your money?
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
            Join thousands of teens already building their financial future. No
            minimum deposit, no hidden fees.
          </p>

          <div className="mt-8">
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 px-9 py-4 bg-white text-juice-green font-heading font-bold text-lg rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] cursor-pointer relative overflow-hidden group"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              {/* Glossy */}
              <span className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/60 to-transparent pointer-events-none rounded-t-2xl" />
              <span className="relative z-10 flex items-center gap-2">
                Start Investing Now
                <ArrowRight className="w-5 h-5" />
              </span>
            </motion.a>
          </div>

          <p className="mt-6 text-sm text-white/60">
            Free forever &middot; No credit card required &middot; Cancel
            anytime
          </p>
        </div>
      </motion.div>
    </section>
  );
}
