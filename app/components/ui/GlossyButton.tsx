"use client";

import { motion } from "motion/react";
import { type ReactNode } from "react";

interface GlossyButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

const sizeMap = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-base",
  lg: "px-9 py-4 text-lg",
};

const variantMap = {
  primary:
    "bg-gradient-to-r from-juice-lime to-juice-green text-white shadow-[0_8px_32px_rgba(34,197,94,0.35)]",
  secondary:
    "bg-gradient-to-r from-juice-purple to-juice-violet text-white shadow-[0_8px_32px_rgba(139,92,246,0.35)]",
  outline:
    "bg-white/80 backdrop-blur-sm border-2 border-juice-green/30 text-slate-800 shadow-[0_4px_16px_rgba(0,0,0,0.06)]",
};

export function GlossyButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: GlossyButtonProps) {
  return (
    <motion.button
      className={`group relative cursor-pointer overflow-hidden font-heading font-bold rounded-2xl transition-shadow duration-300 inline-flex items-center justify-center ${sizeMap[size]} ${variantMap[variant]} ${className}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      onClick={onClick}
    >
      {/* Glossy top highlight */}
      <span className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-2xl" />

      {/* Shine sweep on hover */}
      <span className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        <span className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 transition-all duration-700 ease-out group-hover:left-[150%]" />
      </span>

      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
