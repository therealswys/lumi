"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const workbooks = [
  {
    name: "Animals",
    emoji: "🦁",
    pt: "Animais",
    level: "Easy",
    age: "3+",
    pages: 24,
    cat: "starter",
    bg: "from-sunny-200 via-sunny-100 to-coral-100",
    accent: "bg-sunny-300 text-sunny-500",
  },
  {
    name: "Colors",
    emoji: "🌈",
    pt: "Cores",
    level: "Easy",
    age: "2+",
    pages: 18,
    cat: "starter",
    bg: "from-candy-200 via-grape-100 to-sky-100",
    accent: "bg-candy-200 text-candy-500",
  },
  {
    name: "Numbers",
    emoji: "🔢",
    pt: "Números",
    level: "Medium",
    age: "4+",
    pages: 28,
    cat: "math",
    bg: "from-sky-200 via-sky-100 to-mint-100",
    accent: "bg-sky-200 text-sky-600",
  },
  {
    name: "Fruits",
    emoji: "🍎",
    pt: "Frutas",
    level: "Easy",
    age: "3+",
    pages: 20,
    cat: "starter",
    bg: "from-coral-200 via-sunny-100 to-mint-100",
    accent: "bg-coral-200 text-coral-500",
  },
  {
    name: "Alphabet",
    emoji: "🔤",
    pt: "Alfabeto",
    level: "Medium",
    age: "4+",
    pages: 36,
    cat: "literacy",
    bg: "from-grape-200 via-candy-100 to-sunny-100",
    accent: "bg-grape-200 text-grape-500",
  },
  {
    name: "Family",
    emoji: "👨‍👩‍👧",
    pt: "Família",
    level: "Easy",
    age: "3+",
    pages: 22,
    cat: "social",
    bg: "from-mint-200 via-sky-100 to-grape-100",
    accent: "bg-mint-200 text-mint-500",
  },
  {
    name: "Shapes",
    emoji: "🔺",
    pt: "Formas",
    level: "Easy",
    age: "3+",
    pages: 16,
    cat: "math",
    bg: "from-sky-200 via-grape-100 to-candy-100",
    accent: "bg-sky-200 text-sky-600",
  },
  {
    name: "Greetings",
    emoji: "👋",
    pt: "Saudações",
    level: "Medium",
    age: "5+",
    pages: 26,
    cat: "social",
    bg: "from-candy-200 via-coral-100 to-sunny-100",
    accent: "bg-candy-200 text-candy-500",
  },
];

const filters = [
  { id: "all", label: "Todos" },
  { id: "starter", label: "Primeiros passos" },
  { id: "literacy", label: "Alfabetização" },
  { id: "math", label: "Números & formas" },
  { id: "social", label: "Convivência" },
];

export default function Workbooks() {
  const [active, setActive] = useState("all");
  const filtered =
    active === "all" ? workbooks : workbooks.filter((w) => w.cat === active);

  return (
    <section id="workbooks" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl text-center lg:text-left">
            <span className="section-eyebrow">Apostilas</span>
            <h2 className="heading-display mt-5 text-4xl sm:text-5xl">
              Mais de 40 temas para{" "}
              <span className="gradient-text">explorar</span>
            </h2>
            <p className="mt-5 text-lg text-ink/70">
              Cada apostila é uma jornada ilustrada com exercícios, áudio e jogos.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  active === f.id
                    ? "bg-ink text-white shadow-pop"
                    : "border-2 border-ink/10 bg-white text-ink/70 hover:border-grape-300 hover:text-grape-500"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((w, i) => (
              <motion.article
                key={w.name}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: (i % 4) * 0.05, duration: 0.45 }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/80 bg-white shadow-chunk outline-none transition duration-300 hover:shadow-soft focus-within:ring-4 focus-within:ring-grape-200"
              >
                {/* Thumbnail */}
                <div
                  className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-br ${w.bg}`}
                >
                  <div className="absolute inset-0 dotted-bg opacity-50" aria-hidden />
                  <motion.div
                    className="absolute inset-0 grid place-items-center"
                    whileHover={{ scale: 1.1, rotate: -4 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <span className="text-[8rem] drop-shadow-md">{w.emoji}</span>
                  </motion.div>

                  {/* level badge */}
                  <span
                    className={`absolute left-4 top-4 rounded-full ${w.accent} px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-chunk`}
                  >
                    {w.level}
                  </span>

                  {/* age badge */}
                  <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink shadow-chunk backdrop-blur">
                    <Sparkles className="h-3 w-3 text-grape-500" />
                    {w.age} anos
                  </span>

                  {/* hover overlay */}
                  <div className="absolute inset-0 flex items-end justify-center p-4 opacity-0 transition duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-ink px-4 py-2 text-xs font-bold text-white shadow-pop">
                      Pré-visualizar
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="space-y-3 p-5">
                  <div>
                    <h3 className="font-display text-xl font-bold leading-tight">
                      {w.name}{" "}
                      <span className="text-sm font-medium text-ink/50">
                        · {w.pt}
                      </span>
                    </h3>
                    <p className="text-sm text-ink/60">
                      {w.pages} páginas · áudio incluído
                    </p>
                  </div>
                  <button className="flex w-full items-center justify-between rounded-2xl bg-ink/[0.04] px-4 py-3 text-sm font-bold text-ink transition hover:bg-grape-100 hover:text-grape-500 focus:outline-none focus:ring-4 focus:ring-grape-200">
                    Ver material
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-center">
          <a href="#pricing" className="btn-secondary">
            Ver todas as apostilas →
          </a>
        </div>
      </div>
    </section>
  );
}
