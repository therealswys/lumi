"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, RotateCw, Sparkles, Volume2, XCircle } from "lucide-react";

const TABS = [
  { id: "flashcards", label: "Flashcards" },
  { id: "quiz", label: "Quiz" },
  { id: "matching", label: "Matching" },
];

/* =============== FLASHCARDS =============== */
const cards = [
  { en: "Cat", pt: "Gato", emoji: "🐱", color: "from-candy-200 to-grape-200" },
  { en: "Apple", pt: "Maçã", emoji: "🍎", color: "from-coral-200 to-sunny-200" },
  { en: "Sun", pt: "Sol", emoji: "☀️", color: "from-sunny-200 to-coral-100" },
  { en: "House", pt: "Casa", emoji: "🏠", color: "from-sky-200 to-grape-200" },
  { en: "Star", pt: "Estrela", emoji: "⭐", color: "from-sunny-200 to-candy-200" },
];

function Flashcards() {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = cards[i];

  const next = () => {
    setFlipped(false);
    setTimeout(() => setI((v) => (v + 1) % cards.length), 250);
  };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="flex flex-col items-center">
        <button
          aria-label="Virar carta"
          onClick={() => setFlipped((v) => !v)}
          className="relative h-[340px] w-[260px] [perspective:1200px]"
        >
          <motion.div
            className="absolute inset-0 [transform-style:preserve-3d]"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Front */}
            <div
              className={`absolute inset-0 grid place-items-center rounded-[2rem] border-4 border-white bg-gradient-to-br ${card.color} shadow-pop [backface-visibility:hidden]`}
            >
              <div className="text-center">
                <div className="text-[7rem] leading-none">{card.emoji}</div>
                <p className="mt-2 font-display text-4xl font-bold text-ink">
                  {card.en}
                </p>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/50">
                  toque para virar
                </p>
              </div>
            </div>
            {/* Back */}
            <div
              className="absolute inset-0 grid place-items-center rounded-[2rem] border-4 border-white bg-gradient-to-br from-ink to-grape-600 text-white shadow-pop [backface-visibility:hidden] [transform:rotateY(180deg)]"
            >
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">
                  Em português
                </p>
                <p className="mt-3 font-display text-5xl font-bold">{card.pt}</p>
                <p className="mt-4 text-2xl">{card.emoji}</p>
              </div>
            </div>
          </motion.div>
        </button>

        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={() => alert("🎵 Áudio: " + card.en)}
            className="grid h-12 w-12 place-items-center rounded-full bg-white text-grape-500 shadow-chunk transition hover:scale-105"
          >
            <Volume2 className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5">
            {cards.map((_, idx) => (
              <span
                key={idx}
                className={`h-2.5 rounded-full transition-all ${
                  idx === i ? "w-8 bg-grape-500" : "w-2.5 bg-grape-200"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="rounded-full bg-gradient-to-r from-grape-500 to-candy-400 px-5 py-3 text-sm font-bold text-white shadow-pop transition hover:-translate-y-0.5"
          >
            Próxima →
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-display text-2xl font-bold">Flashcards animados</h3>
        <p className="text-ink/70">
          Cartões grandes, ilustrações fofas e áudio nativo. A criança toca, ouve
          e vira a carta para descobrir a palavra em português. Funciona em
          qualquer dispositivo.
        </p>
        <ul className="space-y-2.5">
          {[
            "Pronúncia gravada por nativos",
            "Animações divertidas a cada acerto",
            "200+ cartões disponíveis no app",
          ].map((t) => (
            <li key={t} className="flex items-center gap-2 text-ink/80">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-mint-200 text-mint-500">
                <CheckCircle2 className="h-4 w-4" strokeWidth={2.6} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* =============== QUIZ =============== */
const quiz = {
  question: "Qual destes é uma fruta? 🍓",
  emoji: "❓",
  options: [
    { label: "Apple", emoji: "🍎", correct: true },
    { label: "Tiger", emoji: "🐯", correct: false },
    { label: "Cloud", emoji: "☁️", correct: false },
    { label: "Truck", emoji: "🚚", correct: false },
  ],
};

function Quiz() {
  const [picked, setPicked] = useState(null);

  const reset = () => setPicked(null);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="space-y-4 order-2 lg:order-1">
        <h3 className="font-display text-2xl font-bold">Quiz interativo</h3>
        <p className="text-ink/70">
          Perguntas curtas com feedback imediato. As crianças aprendem com
          recompensas visuais e sonoras a cada resposta certa.
        </p>
        <div className="rounded-3xl border-2 border-dashed border-grape-200 bg-grape-50/40 p-5">
          <p className="text-sm font-bold uppercase tracking-wider text-grape-500">
            Pontuação atual
          </p>
          <div className="mt-2 flex items-end gap-2">
            <span className="font-display text-5xl font-bold text-grape-500">
              {picked?.correct ? 12 : 11}
            </span>
            <span className="pb-2 text-ink/60">/ 20 estrelinhas</span>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-white">
            <motion.div
              className="h-full bg-gradient-to-r from-grape-500 to-candy-400"
              initial={{ width: "55%" }}
              animate={{ width: picked?.correct ? "60%" : "55%" }}
            />
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border-4 border-white bg-gradient-to-br from-sky-100 via-grape-50 to-candy-100 p-7 shadow-soft order-1 lg:order-2">
        <div className="mb-5 flex items-center justify-between">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-ink shadow-chunk">
            Question 3 / 5
          </span>
          <button
            onClick={reset}
            className="grid h-9 w-9 place-items-center rounded-full bg-white text-grape-500 shadow-chunk"
            aria-label="Tentar novamente"
          >
            <RotateCw className="h-4 w-4" />
          </button>
        </div>
        <h4 className="font-display text-2xl font-bold text-ink">
          {quiz.question}
        </h4>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {quiz.options.map((o) => {
            const state =
              picked === null
                ? "idle"
                : o === picked
                ? o.correct
                  ? "correct"
                  : "wrong"
                : o.correct && picked && !picked.correct
                ? "correct"
                : "muted";
            return (
              <motion.button
                key={o.label}
                onClick={() => picked === null && setPicked(o)}
                whileHover={picked === null ? { y: -3 } : {}}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left font-bold transition ${
                  state === "idle"
                    ? "border-white bg-white hover:border-grape-300"
                    : state === "correct"
                    ? "border-mint-300 bg-mint-100 text-mint-500"
                    : state === "wrong"
                    ? "border-coral-300 bg-coral-100 text-coral-500"
                    : "border-white/60 bg-white/60 text-ink/40"
                }`}
              >
                <span className="text-2xl">{o.emoji}</span>
                <span className="flex-1">{o.label}</span>
                {state === "correct" && <CheckCircle2 className="h-5 w-5" />}
                {state === "wrong" && <XCircle className="h-5 w-5" />}
              </motion.button>
            );
          })}
        </div>
        <AnimatePresence>
          {picked && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-5 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold ${
                picked.correct
                  ? "bg-mint-200 text-mint-500"
                  : "bg-coral-100 text-coral-500"
              }`}
            >
              {picked.correct ? (
                <>
                  <Sparkles className="h-5 w-5" /> Excellent! +1 estrelinha 🌟
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5" /> Quase! A resposta correta era Apple 🍎
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* =============== MATCHING =============== */
const wordItems = [
  { id: "1", en: "Dog", emoji: "🐶" },
  { id: "2", en: "Banana", emoji: "🍌" },
  { id: "3", en: "Car", emoji: "🚗" },
  { id: "4", en: "Heart", emoji: "❤️" },
];

function Matching() {
  const [matches, setMatches] = useState({});
  const [picked, setPicked] = useState(null);

  const shuffledEmojis = useMemo(
    () => [...wordItems].sort(() => Math.random() - 0.5),
    []
  );

  const tryMatch = (id) => {
    if (!picked) return setPicked(id);
    if (picked === id) {
      setMatches((m) => ({ ...m, [id]: true }));
    }
    setPicked(null);
  };

  const reset = () => {
    setMatches({});
    setPicked(null);
  };

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="rounded-[2rem] border-4 border-white bg-gradient-to-br from-mint-100 via-sky-50 to-grape-100 p-6 shadow-soft sm:p-8">
        <div className="mb-5 flex items-center justify-between">
          <p className="font-display text-lg font-bold">Match the words</p>
          <button
            onClick={reset}
            className="grid h-9 w-9 place-items-center rounded-full bg-white text-grape-500 shadow-chunk"
            aria-label="Reiniciar"
          >
            <RotateCw className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-3">
            {wordItems.map((w) => (
              <button
                key={"w" + w.id}
                onClick={() => tryMatch(w.id)}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 font-bold transition ${
                  matches[w.id]
                    ? "border-mint-300 bg-mint-100 text-mint-500"
                    : picked === w.id
                    ? "border-grape-400 bg-grape-100 text-grape-500"
                    : "border-white bg-white hover:border-grape-300"
                }`}
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-xs">
                  A
                </span>
                {w.en}
                {matches[w.id] && <CheckCircle2 className="ml-auto h-4 w-4" />}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {shuffledEmojis.map((w) => (
              <button
                key={"e" + w.id}
                onClick={() => tryMatch(w.id)}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 font-bold transition ${
                  matches[w.id]
                    ? "border-mint-300 bg-mint-100"
                    : picked === w.id
                    ? "border-grape-400 bg-grape-100"
                    : "border-white bg-white hover:border-grape-300"
                }`}
              >
                <span className="text-2xl">{w.emoji}</span>
                {matches[w.id] && (
                  <span className="ml-auto text-mint-500">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-display text-2xl font-bold">Jogo da memória</h3>
        <p className="text-ink/70">
          Conecte palavras em inglês com a ilustração certa. Estimula a
          associação visual e a memória sem precisar saber ler.
        </p>
        <ul className="space-y-2.5">
          {[
            "Sem cronômetro: a criança brinca no próprio ritmo",
            "Confetes e som de vitória a cada par certo",
            "Modos: animais, frutas, cores, ações…",
          ].map((t) => (
            <li key={t} className="flex items-center gap-2 text-ink/80">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-candy-200 text-candy-500">
                <CheckCircle2 className="h-4 w-4" strokeWidth={2.6} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Interactive() {
  const [active, setActive] = useState("flashcards");

  return (
    <section id="interactive" className="relative overflow-hidden bg-cream py-24 sm:py-28">
      <div className="absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-grape-200 opacity-40 blur-3xl" aria-hidden />
      <div className="absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-candy-200 opacity-50 blur-3xl" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Experimente agora</span>
          <h2 className="heading-display mt-5 text-4xl sm:text-5xl">
            Toque, ouça e <span className="gradient-text">aprenda</span>
          </h2>
          <p className="mt-5 text-lg text-ink/70">
            Uma amostra real do que sua criança vai usar no app — sem precisar
            criar conta.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-ink/10 bg-white p-1.5 shadow-chunk">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  active === t.id ? "text-white" : "text-ink/60 hover:text-ink"
                }`}
              >
                {active === t.id && (
                  <motion.span
                    layoutId="tabPill"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-grape-500 to-candy-400"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-[2.5rem] border border-white/70 bg-white/60 p-6 shadow-soft backdrop-blur sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {active === "flashcards" && <Flashcards />}
              {active === "quiz" && <Quiz />}
              {active === "matching" && <Matching />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
