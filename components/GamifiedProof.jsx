"use client";
import { motion } from "framer-motion";
import { Medal, Star, Target, TrendingUp, Trophy } from "lucide-react";

const gameItems = [
  { icon: Star, title: "Ganhe estrelas", desc: "A cada atividade concluída." },
  { icon: Trophy, title: "Desbloqueie conquistas", desc: "Pequenas vitórias visíveis." },
  { icon: Target, title: "Complete missões", desc: "Metas curtas por tema." },
  { icon: TrendingUp, title: "Acompanhe progresso", desc: "Pais veem a evolução." },
];

export default function GamifiedProof() {
  return (
    <section className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="rounded-[2rem] border border-white/80 bg-white/70 p-6 shadow-soft backdrop-blur sm:p-8"
          >
            <span className="section-eyebrow">Gamificação leve</span>
            <h2 className="heading-display mt-4 text-3xl sm:text-4xl">
              Cada atividade vira uma <span className="gradient-text">pequena missão</span>
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {gameItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 rounded-2xl bg-cream/80 p-4"
                >
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-2xl bg-gradient-to-br from-mint-300 to-grape-300 text-white shadow-chunk">
                    <item.icon className="h-5 w-5" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-ink">{item.title}</h3>
                    <p className="text-sm text-ink/60">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.1 }}
            className="relative overflow-hidden rounded-[2rem] border-2 border-candy-100 bg-gradient-to-br from-candy-100 via-white to-sunny-100 p-7 shadow-pop"
          >
            <Medal className="h-10 w-10 text-grape-500" />
            <div className="mt-4 flex gap-1 text-sunny-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5" fill="currentColor" />
              ))}
            </div>
            <blockquote className="mt-4 text-lg font-semibold leading-relaxed text-ink">
              "Meu filho pediu para repetir a atividade dos animais três vezes. Ele aprendeu brincando, sem eu precisar insistir."
            </blockquote>
            <figcaption className="mt-5 text-sm font-bold text-ink/60">
              Ana Paula, mãe do Theo, 5 anos
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
