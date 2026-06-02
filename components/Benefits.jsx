"use client";
import { motion } from "framer-motion";
import {
  Smile,
  Eye,
  Printer,
  Volume2,
  Baby,
  Clock,
} from "lucide-react";

const items = [
  {
    icon: Smile,
    title: "Aprendizado divertido",
    desc: "Lições curtas em formato de brincadeira que prendem a atenção sem cansar.",
    palette: {
      bg: "bg-candy-100",
      icon: "bg-candy-300 text-white",
      shadow: "shadow-chunk-candy",
    },
    featured: true,
  },
  {
    icon: Eye,
    title: "Método 100% visual",
    desc: "Ilustrações grandes e animações guiam a criança mesmo antes da alfabetização.",
    palette: {
      bg: "bg-sky-100",
      icon: "bg-sky-400 text-white",
      shadow: "shadow-chunk",
    },
  },
  {
    icon: Printer,
    title: "Atividades imprimíveis",
    desc: "Apostilas em PDF de alta qualidade — imprima quantas vezes quiser.",
    palette: {
      bg: "bg-mint-100",
      icon: "bg-mint-400 text-white",
      shadow: "shadow-chunk-mint",
    },
  },
  {
    icon: Volume2,
    title: "Áudio de nativos",
    desc: "Áudios gravados por nativos americanos, com pronúncia lenta e cristalina.",
    palette: {
      bg: "bg-grape-100",
      icon: "bg-grape-500 text-white",
      shadow: "shadow-chunk-grape",
    },
    featured: true,
  },
  {
    icon: Baby,
    title: "Ideal para pré-escola",
    desc: "Conteúdo planejado por pedagogos para crianças de 2 a 6 anos.",
    palette: {
      bg: "bg-sunny-100",
      icon: "bg-sunny-400 text-white",
      shadow: "shadow-chunk-sunny",
    },
  },
  {
    icon: Clock,
    title: "Aulas de 5 minutos",
    desc: "Mini lições rápidas que cabem na rotina e mantêm a criança engajada.",
    palette: {
      bg: "bg-coral-100",
      icon: "bg-coral-400 text-white",
      shadow: "shadow-chunk",
    },
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Por que a Lumi</span>
          <h2 className="heading-display mt-5 text-4xl sm:text-5xl">
            Tudo que sua criança precisa para amar{" "}
            <span className="gradient-text">o inglês</span>
          </h2>
          <p className="mt-5 text-lg text-ink/70">
            Um método pensado para os primeiros anos: leve, visual e cheio de
            descobertas.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.6 : 0.6 }}
              className={`group relative overflow-hidden rounded-3xl ${it.featured ? "border-2 border-grape-200 p-8 shadow-pop" : `border border-white/80 p-7 ${it.palette.shadow}`} ${it.palette.bg} transition duration-300`}
            >
              {it.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-grape-500 shadow-chunk">
                  Essencial
                </span>
              )}
              <div
                className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl ${it.palette.icon} shadow-chunk transition duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6`}
              >
                <it.icon className="h-7 w-7" strokeWidth={2.4} />
              </div>
              <h3 className="font-display text-xl font-bold">{it.title}</h3>
              <p className="mt-2 text-ink/70">{it.desc}</p>

              {/* decorative dots */}
              <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/40 blur-2xl" aria-hidden />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
