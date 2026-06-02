"use client";
import { motion } from "framer-motion";
import { BookMarked, Printer, Gamepad2, Trophy } from "lucide-react";

const steps = [
  {
    icon: BookMarked,
    title: "Escolhe",
    desc: "Mais de 40 temas — animais, cores, números, família e muito mais.",
    color: "from-sky-300 to-sky-500",
    chip: "bg-sky-100 text-sky-600",
  },
  {
    icon: Printer,
    title: "Aprende",
    desc: "PDFs prontos para impressão ou versão interativa direto no tablet.",
    color: "from-grape-300 to-grape-500",
    chip: "bg-grape-100 text-grape-500",
  },
  {
    icon: Gamepad2,
    title: "Pratica",
    desc: "Atividades guiadas, áudios e jogos que ensinam de forma natural.",
    color: "from-candy-300 to-candy-400",
    chip: "bg-candy-100 text-candy-500",
  },
  {
    icon: Trophy,
    title: "Evolui",
    desc: "Estrelinhas, certificados e medalhas a cada conquista.",
    color: "from-sunny-300 to-sunny-400",
    chip: "bg-sunny-100 text-sunny-500",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-grape-50/40 to-cream py-24 sm:py-28"
    >
      <div className="absolute inset-0 -z-10 dotted-bg opacity-50" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Como funciona</span>
          <h2 className="heading-display mt-5 text-4xl sm:text-5xl">
            Em 4 passos a criança já está{" "}
            <span className="gradient-text">aprendendo</span>
          </h2>
          <p className="mt-5 text-lg text-ink/70">
            Simples para os pais, mágico para as crianças. Veja como começar.
          </p>
        </div>

        <div className="relative mt-20">
          {/* Connecting dashed line (desktop) */}
          <svg
            aria-hidden
            viewBox="0 0 1200 120"
            className="absolute left-0 right-0 top-10 hidden h-24 w-full lg:block"
          >
            <motion.path
              d="M80 60 Q 280 -20 460 60 T 860 60 T 1140 60"
              fill="none"
              stroke="url(#stepGrad)"
              strokeWidth="3"
              strokeDasharray="2 8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="stepGrad" x1="0" x2="1">
                <stop offset="0%" stopColor="#7DC4FF" />
                <stop offset="33%" stopColor="#9B79FF" />
                <stop offset="66%" stopColor="#FB55A1" />
                <stop offset="100%" stopColor="#FFB72E" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative"
              >
                {i < steps.length - 1 && (
                  <div className="absolute left-8 top-full h-8 border-l-2 border-dashed border-grape-200 sm:hidden" />
                )}
                <div className="relative rounded-3xl border border-white/70 bg-white p-7 shadow-chunk transition hover:-translate-y-1 hover:shadow-soft">
                  <div
                    className={`mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-pop`}
                  >
                    <s.icon className="h-8 w-8" strokeWidth={2.4} />
                  </div>
                  <span
                    className={`mb-3 inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${s.chip}`}
                  >
                    Passo {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-ink/70">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
