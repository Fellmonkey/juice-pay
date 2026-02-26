"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { GlossyButton } from "./ui/GlossyButton";

/* ——— 3D Floating Credit Card ——— */
function FloatingCard({
  mouseX,
  mouseY,
}: {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
}) {
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [15, -15]), {
    stiffness: 100,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-15, 15]), {
    stiffness: 100,
    damping: 20,
  });

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-44 cursor-pointer"
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      animate={{ y: [0, -16, 0] }}
      transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
    >
      {/* Card body */}
      <div className="w-full h-full rounded-3xl bg-gradient-to-br from-juice-purple via-juice-violet to-juice-pink p-6 shadow-[0_25px_60px_rgba(139,92,246,0.4)] relative overflow-hidden">
        {/* Glossy overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-3xl pointer-events-none"
          style={{ height: "55%" }}
        />
        {/* Chip */}
        <div className="w-10 h-7 rounded-lg bg-gradient-to-br from-amber-300 to-amber-500 shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)]" />
        {/* Number */}
        <div className="mt-6 text-white/80 font-mono text-sm tracking-[0.2em]">
          &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;
          &bull;&bull;&bull;&bull; 4242
        </div>
        {/* Footer */}
        <div className="mt-3 flex justify-between items-end">
          <div>
            <div className="text-white/50 text-[10px] uppercase tracking-widest">
              Cardholder
            </div>
            <div className="text-white font-bold text-sm">JUICE KID</div>
          </div>
          <div className="text-right">
            <div className="text-white/50 text-[10px] uppercase tracking-widest">
              Expires
            </div>
            <div className="text-white font-bold text-sm">12/28</div>
          </div>
        </div>
        {/* Holographic shimmer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent rounded-3xl pointer-events-none" />
      </div>
    </motion.div>
  );
}

/* ——— Floating Coin ——— */
function FloatingCoin({
  delay,
  size,
  left,
  top,
  mouseX,
  mouseY,
}: {
  delay: number;
  size: number;
  left: string;
  top: string;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
}) {
  const offsetX = useSpring(useTransform(mouseX, [0, 1], [-12, 12]), {
    stiffness: 50,
    damping: 20,
  });
  const offsetY = useSpring(useTransform(mouseY, [0, 1], [-12, 12]), {
    stiffness: 50,
    damping: 20,
  });

  return (
    <motion.div
      className="absolute"
      style={{ left, top, x: offsetX, y: offsetY }}
      animate={{
        y: [0, -12, 0],
        rotateY: [0, 360],
      }}
      transition={{
        y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay },
        rotateY: { duration: 6, repeat: Infinity, ease: "linear", delay },
      }}
    >
      <div
        className="rounded-full bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500 flex items-center justify-center font-heading font-bold text-amber-800 shadow-[0_8px_24px_rgba(245,158,11,0.4)]"
        style={{ width: size, height: size, fontSize: size * 0.45 }}
      >
        $
      </div>
    </motion.div>
  );
}

/* ——— Floating Gem ——— */
function FloatingGem({
  delay,
  left,
  top,
  color,
  mouseX,
  mouseY,
}: {
  delay: number;
  left: string;
  top: string;
  color: string;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
}) {
  const offsetX = useSpring(useTransform(mouseX, [0, 1], [-18, 18]), {
    stiffness: 40,
    damping: 20,
  });
  const offsetY = useSpring(useTransform(mouseY, [0, 1], [-18, 18]), {
    stiffness: 40,
    damping: 20,
  });

  return (
    <motion.div
      className="absolute"
      style={{ left, top, x: offsetX, y: offsetY }}
      animate={{ y: [0, -14, 0], rotate: [0, 20, 0] }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <div
        className="w-8 h-8 shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${color}, white)`,
          clipPath:
            "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
        }}
      />
    </motion.div>
  );
}

/* ——— Hero Section ——— */
export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  function handleMouseMove(e: React.MouseEvent) {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-gradient-to-br from-juice-lime/20 to-juice-green/10 rounded-full blur-3xl animate-[blob_8s_ease-in-out_infinite]" />
        <div className="absolute top-1/2 -left-48 w-[400px] h-[400px] bg-gradient-to-br from-juice-purple/15 to-juice-pink/10 rounded-full blur-3xl animate-[blob_10s_ease-in-out_infinite_2s]" />
        <div className="absolute -bottom-20 right-1/4 w-[350px] h-[350px] bg-gradient-to-br from-juice-orange/15 to-juice-amber/10 rounded-full blur-3xl animate-[blob_12s_ease-in-out_infinite_4s]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        {/* ---- Content ---- */}
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-juice-green/10 border border-juice-green/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-juice-green animate-pulse" />
              <span className="text-sm font-medium text-juice-green">
                Now available for teens 13+
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl leading-[1.08] text-slate-900"
          >
            Invest from{" "}
            <span className="bg-gradient-to-r from-juice-lime via-juice-green to-juice-emerald bg-clip-text text-transparent">
              pocket money
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg text-slate-600 leading-relaxed max-w-md"
          >
            The fun finance app that makes investing feel like a game. Start with
            as little as $1, learn by doing, and watch your money grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <GlossyButton size="lg">
              <span className="flex items-center gap-2">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </span>
            </GlossyButton>
            <GlossyButton variant="outline" size="lg">
              <span className="flex items-center gap-2">
                <Play className="w-4 h-4 fill-current" />
                Watch Demo
              </span>
            </GlossyButton>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[
                "from-juice-lime to-juice-green",
                "from-juice-purple to-juice-violet",
                "from-juice-orange to-juice-amber",
                "from-juice-pink to-juice-rose",
              ].map((gradient, i) => (
                <div
                  key={i}
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${gradient} border-2 border-white shadow-sm`}
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Loved by 50,000+ young investors
              </p>
            </div>
          </motion.div>
        </div>

        {/* ---- 3D Floating Scene ---- */}
        <div
          className="relative h-[400px] lg:h-[550px] flex items-center justify-center"
          style={{ perspective: 1200 }}
        >
          <FloatingCard mouseX={mouseX} mouseY={mouseY} />

          <FloatingCoin
            mouseX={mouseX}
            mouseY={mouseY}
            delay={0}
            size={48}
            left="10%"
            top="12%"
          />
          <FloatingCoin
            mouseX={mouseX}
            mouseY={mouseY}
            delay={1}
            size={36}
            left="82%"
            top="18%"
          />
          <FloatingCoin
            mouseX={mouseX}
            mouseY={mouseY}
            delay={2}
            size={28}
            left="14%"
            top="76%"
          />
          <FloatingCoin
            mouseX={mouseX}
            mouseY={mouseY}
            delay={0.5}
            size={42}
            left="76%"
            top="72%"
          />

          <FloatingGem
            mouseX={mouseX}
            mouseY={mouseY}
            delay={0}
            left="4%"
            top="44%"
            color="#84CC16"
          />
          <FloatingGem
            mouseX={mouseX}
            mouseY={mouseY}
            delay={1.5}
            left="90%"
            top="48%"
            color="#8B5CF6"
          />
          <FloatingGem
            mouseX={mouseX}
            mouseY={mouseY}
            delay={3}
            left="68%"
            top="8%"
            color="#EC4899"
          />
        </div>
      </div>
    </section>
  );
}
