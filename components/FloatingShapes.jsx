"use client";
import { motion } from "framer-motion";
import { Cloud, Star, Sparkles, Heart } from "lucide-react";

export function Blob({ className = "", color = "bg-grape-200" }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -z-10 animate-blob blur-3xl opacity-60 ${color} ${className}`}
    />
  );
}

const shapes = [
  { Icon: Cloud, color: "text-sky-300", size: 48, top: "8%", left: "5%", delay: 0 },
  { Icon: Star, color: "text-sunny-300", size: 32, top: "16%", left: "92%", delay: 0.6, mobile: true },
  { Icon: Sparkles, color: "text-candy-300", size: 28, top: "60%", left: "4%", delay: 1.2, mobile: true },
  { Icon: Heart, color: "text-coral-300", size: 28, top: "75%", left: "90%", delay: 0.4 },
  { Icon: Star, color: "text-mint-300", size: 24, top: "40%", left: "94%", delay: 0.9 },
  { Icon: Cloud, color: "text-grape-200", size: 56, top: "70%", left: "8%", delay: 1.8 },
];

export function ScatteredShapes({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 ${className}`} aria-hidden>
      {shapes.map(({ Icon, color, size, top, left, delay, mobile }, i) => (
        <motion.div
          key={i}
          className={`absolute ${color} ${mobile ? "" : "hidden sm:block"}`}
          style={{ top, left }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0.55, 1, 0.55],
            y: [0, -14, 0],
            rotate: [0, i % 2 === 0 ? 8 : -8, 0],
            scale: [0.92, 1.14, 0.92],
          }}
          transition={{
            duration: 5 + i * 0.4,
            delay,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        >
          <Icon size={size} strokeWidth={2} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}

export function FloatingLetters({ letters = ["A", "B", "C", "1", "2", "★"] }) {
  const palette = [
    "bg-sky-200 text-sky-600",
    "bg-candy-200 text-candy-500",
    "bg-mint-200 text-mint-500",
    "bg-sunny-200 text-sunny-500",
    "bg-grape-200 text-grape-500",
    "bg-coral-200 text-coral-500",
  ];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {letters.map((l, i) => {
        const positions = [
          { top: "8%", left: "10%" },
          { top: "12%", right: "12%" },
          { top: "60%", left: "4%" },
          { top: "70%", right: "8%" },
          { top: "32%", right: "0%" },
          { top: "85%", left: "30%" },
        ];
        const pos = positions[i % positions.length];
        return (
          <motion.span
            key={i}
            className={`absolute flex h-12 w-12 items-center justify-center rounded-2xl font-display text-xl font-bold shadow-chunk ${palette[i % palette.length]}`}
            style={pos}
            initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -12, 0],
              rotate: [-6, 6, -6],
            }}
            transition={{
              duration: 5 + i * 0.5,
              delay: i * 0.15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {l}
          </motion.span>
        );
      })}
    </div>
  );
}
