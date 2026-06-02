"use client";
import { motion } from "framer-motion";

const partners = [
  "Escolinha Florescer",
  "Colégio Pequenino",
  "Clube do Saber",
  "Educa+ Bilingual",
  "Brincando se Aprende",
  "Maria Montessori",
  "BabyCampus",
  "Pré-Escola Sol",
];

export default function TrustStrip() {
  return (
    <section aria-label="Parceiros" className="relative border-y border-ink/5 bg-white/60 py-8 backdrop-blur">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.22em] text-ink/50">
        Adotado por mais de 240 escolas e creches
      </p>
      <div className="mask-fade-x overflow-hidden">
        <motion.div
          className="flex w-max items-center gap-12 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...partners, ...partners].map((p, i) => (
            <span
              key={i}
              className="font-display text-xl font-semibold text-ink/40 transition hover:text-grape-500"
            >
              {p}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
