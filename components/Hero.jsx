"use client";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Gamepad2, Play, ShieldCheck, Star } from "lucide-react";
import Mascot from "./Mascot";
import { Blob, ScatteredShapes, FloatingLetters } from "./FloatingShapes";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-28"
    >
      {/* Background blobs */}
      <Blob className="left-[-10%] top-10 h-[420px] w-[420px]" color="bg-sky-200" />
      <Blob className="right-[-8%] top-40 h-[380px] w-[380px]" color="bg-candy-200" />
      <Blob className="bottom-[-10%] left-[20%] h-[320px] w-[320px]" color="bg-mint-200" />
      <ScatteredShapes />

      <div className="absolute inset-0 -z-10 grid-bg opacity-40" aria-hidden />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:px-10">
        {/* Copy */}
        <div className="relative z-10 mx-auto max-w-[22rem] text-center sm:max-w-2xl lg:mx-0 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-4 flex max-w-[20rem] items-center gap-3 rounded-[1.75rem] border border-white/80 bg-white/75 p-3 text-left shadow-soft backdrop-blur sm:hidden"
          >
            <div className="relative grid h-24 w-24 flex-none place-items-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-sunny-100 via-white to-candy-100">
              <Mascot size={86} />
            </div>
            <div>
              <p className="font-display text-xl font-bold leading-tight text-ink">
                Oi, eu sou a Lumi!
              </p>
              <p className="mt-1 text-sm font-semibold leading-snug text-ink/60">
                Vamos brincar de inglês hoje?
              </p>
              <span className="mt-2 inline-flex rounded-full bg-mint-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-mint-500">
                Demo sem cadastro
              </span>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="show" custom={0} variants={fadeUp}>
            <span className="section-eyebrow max-sm:px-3 max-sm:text-[10px] max-sm:tracking-[0.12em]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-500" />
              </span>
              Novo · método visual aprovado por pedagogos
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={1}
            variants={fadeUp}
            className="heading-display mt-4 text-balance text-[2.55rem] leading-[0.98] sm:mt-5 sm:text-6xl lg:text-7xl"
          >
            Seu filho aprende inglês{" "}
            <span className="relative inline-block">
              <span className="gradient-text">brincando</span>
              <motion.svg
                viewBox="0 0 240 22"
                className="absolute -bottom-2 left-0 h-3 w-full"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1, duration: 1, ease: "easeOut" }}
              >
                <motion.path
                  d="M2 14 Q60 4 120 12 T238 8"
                  fill="none"
                  stroke="url(#wavy)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="wavy" x1="0" x2="1">
                    <stop offset="0%" stopColor="#7C5BF5" />
                    <stop offset="50%" stopColor="#FB55A1" />
                    <stop offset="100%" stopColor="#FFB72E" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={2}
            variants={fadeUp}
            className="mx-auto mt-4 max-w-[20rem] text-pretty text-base leading-7 text-ink/70 sm:mt-5 sm:max-w-xl sm:text-lg lg:mx-0 lg:text-xl"
          >
            Atividades curtas, áudio nativo e jogos visuais para crianças de{" "}
            <strong className="text-ink">2 a 6 anos</strong> começarem sem pressão.
            A primeira atividade fica pronta em menos de 1 minuto.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={3}
            variants={fadeUp}
            className="mt-5 flex flex-col items-center gap-2.5 sm:mt-7 sm:flex-row sm:gap-3 lg:items-start"
          >
            <a href="#pricing" className="btn-primary group w-full max-sm:py-3.5 sm:w-auto">
              Começar grátis agora
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-0.5" />
            </a>
            <a href="#interactive" className="btn-secondary w-full max-sm:py-3.5 sm:w-auto">
              <Gamepad2 className="h-5 w-5" />
              Experimentar atividade
            </a>
            <a href="#workbooks" className="btn-secondary hidden w-full sm:inline-flex sm:w-auto">
              <BookOpen className="h-5 w-5" />
              Ver apostilas
            </a>
          </motion.div>

          <motion.p
            initial="hidden"
            animate="show"
            custom={3.5}
            variants={fadeUp}
            className="mx-auto mt-3 max-w-[18rem] text-xs font-bold leading-snug text-ink/55 sm:max-w-none sm:text-sm"
          >
            Sem cartão de crédito · primeira atividade em menos de 1 minuto
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={4}
            variants={fadeUp}
            className="mt-4 grid grid-cols-2 gap-2 text-left sm:mt-5 sm:grid-cols-4"
          >
            {[
              ["4.9/5", "avaliação"],
              ["12.000+", "famílias"],
              ["240+", "atividades"],
              ["98%", "satisfação"],
            ].map(([num, label], i) => (
              <div
                key={label}
                className={`rounded-2xl border border-white/70 bg-white/75 px-3 py-2 shadow-chunk backdrop-blur ${i > 1 ? "hidden sm:block" : ""}`}
              >
                <p className="font-display text-base font-bold text-ink sm:text-lg">{num}</p>
                <p className="text-[10px] font-bold uppercase tracking-wide text-ink/50 sm:text-xs">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            custom={5}
            variants={fadeUp}
            className="mt-6 hidden flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm sm:flex lg:justify-start"
          >
            <div className="flex items-center -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/64?img=${i + 12}`}
                  alt=""
                  className="h-9 w-9 rounded-full border-2 border-cream object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-sunny-400">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4" fill="currentColor" />
                ))}
                <span className="ml-2 font-bold text-ink">4.9/5</span>
              </div>
              <p className="text-ink/60">
                <strong className="text-ink">+12 mil famílias</strong> aprendendo brincando
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-mint-200 bg-mint-50 px-3 py-1.5 text-mint-500">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-bold">Conteúdo seguro &amp; sem anúncios</span>
            </div>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto hidden w-full max-w-md sm:block lg:max-w-none"
        >
          <div className="relative aspect-square w-full">
            {/* Big glassy disc */}
            <div className="absolute inset-4 rounded-[40%_60%_55%_45%/_50%_45%_55%_50%] bg-gradient-to-br from-white via-grape-100 to-candy-100 shadow-soft animate-blob" />
            <div className="absolute inset-12 rounded-blob border border-white/80 bg-white/40 backdrop-blur-md" />

            {/* Mascot */}
            <div className="absolute inset-0 grid place-items-center">
              <Mascot size={320} />
            </div>

            {/* Floating letters */}
            <FloatingLetters letters={["A", "B", "C", "1", "2", "★"]} />

            {/* Floating chips */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -left-2 top-1/3 flex animate-bobble items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold shadow-chunk-grape"
            >
              <span className="grid h-7 w-7 place-items-center rounded-xl bg-sky-200 text-sky-600">
                🎧
              </span>
              <span>
                Áudio nativo
                <br />
                <span className="text-ink/60">Pronúncia clara</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute -right-2 top-16 flex animate-bobble items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold shadow-chunk-candy"
              style={{ animationDelay: "0.6s" }}
            >
              <span className="grid h-7 w-7 place-items-center rounded-xl bg-mint-200 text-mint-500">
                ⭐
              </span>
              <span>
                Lição completa!
                <br />
                <span className="text-ink/60">+10 estrelinhas</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-2 left-1/2 flex -translate-x-1/2 animate-bobble items-center gap-3 rounded-2xl bg-white px-4 py-3 text-xs font-bold shadow-chunk-mint"
              style={{ animationDelay: "1.2s" }}
            >
              <button className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-mint-300 to-mint-400 text-white shadow-pop">
                <Play className="h-4 w-4" fill="currentColor" />
              </button>
              <div className="leading-tight">
                <p>Lesson 1 · Animals</p>
                <p className="text-ink/60">2 min · com áudio</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
