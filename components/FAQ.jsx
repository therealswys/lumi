"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MessageCircleQuestion } from "lucide-react";

const faqs = [
  {
    q: "Preciso imprimir as apostilas?",
    a: "Não! Todas as apostilas funcionam tanto online (no celular, tablet ou computador) quanto impressas. Os pais escolhem o que combina mais com a rotina da família. As impressões usam papel A4 e você imprime quantas vezes quiser.",
  },
  {
    q: "Funciona no celular e tablet?",
    a: "Sim. A Lumi é 100% responsiva e roda em qualquer dispositivo moderno: smartphone, tablet ou notebook. Para iPad recomendamos a versão tablet — ela aproveita melhor as ilustrações e os jogos.",
  },
  {
    q: "Serve para crianças de 4 anos?",
    a: "Perfeito para essa idade! Nosso conteúdo é dividido por faixas (2-3, 4-5 e 6+ anos), com vocabulário, áudio e jogos pensados para o estágio cognitivo de cada uma. As apostilas marcadas como Easy são ideais para começar.",
  },
  {
    q: "Tem áudio para a pronúncia?",
    a: "Sim. Cada palavra vem com áudio gravado por professores nativos americanos, em ritmo lento e cristalino. A criança toca no botão e ouve a pronúncia correta quantas vezes quiser.",
  },
  {
    q: "Posso usar a Lumi na minha escola?",
    a: "Claro! Temos um plano School com licenças por turma, painel para professores, relatórios de progresso e material alinhado à BNCC. Oferecemos treinamento online gratuito para a equipe pedagógica.",
  },
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim, sem multa nem burocracia. Você pode cancelar diretamente pelo painel da sua conta a qualquer momento. Oferecemos ainda 7 dias de garantia para experimentar — se não amar, devolvemos 100% do valor.",
  },
];

function Item({ q, a, open, onClick, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: i * 0.05 }}
      className={`overflow-hidden rounded-3xl border-2 transition ${
        open
          ? "border-grape-300 bg-white shadow-soft"
          : "border-ink/10 bg-white/85 shadow-chunk hover:border-grape-200"
      }`}
    >
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus:ring-4 focus:ring-grape-200"
      >
        <span className="font-display text-lg font-bold text-ink">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          className={`grid h-10 w-10 flex-none place-items-center rounded-full transition ${
            open ? "bg-grape-500 text-white shadow-pop" : "bg-grape-100 text-grape-600"
          }`}
        >
          <Plus className="h-4 w-4" strokeWidth={3} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <p className="px-6 pb-7 leading-relaxed text-ink/75">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-gradient-to-b from-cream to-grape-50/50 py-24 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-10">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <span className="section-eyebrow">FAQ</span>
          <h2 className="heading-display mt-5 text-4xl sm:text-5xl">
            Tirando todas as <span className="gradient-text">dúvidas</span>
          </h2>
          <p className="mt-5 text-ink/70">
            Não encontrou o que procurava? A gente responde rapidinho.
          </p>
          <a
            href="mailto:oi@lumi.app"
            className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-5 py-3 font-display text-sm font-bold text-ink shadow-chunk transition hover:border-grape-300 hover:text-grape-500"
          >
            <MessageCircleQuestion className="h-4 w-4" />
            Falar com o suporte
          </a>
        </div>

        <div className="space-y-4">
          {faqs.map((f, i) => (
            <Item
              key={f.q}
              {...f}
              i={i}
              open={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
