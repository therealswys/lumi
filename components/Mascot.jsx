"use client";
import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Lumi mascot image.
 * Sized via the `size` prop and animated to match the hero motion.
 */
export default function Mascot({ size = 280, className = "" }) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        className="relative h-full w-full drop-shadow-[0_30px_30px_rgba(124,91,245,0.25)]"
        animate={{ rotate: [-2, 2, -2], scale: [1, 1.03, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/logofoxpng.png"
          alt="Raposa Lumi"
          fill
          priority
          sizes={`${size}px`}
          className="object-contain"
        />
      </motion.div>
    </motion.div>
  );
}
