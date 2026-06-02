"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Crown, GraduationCap, Heart } from "lucide-react";

const plans = [
  {
    id: "starter",
    icon: Heart,
    name: "Starter",
    desc: "Ideal para conhecer a plataforma em casa.",
    monthly: 29.9,
    yearly: 19.9,
    features: [
      "10 apostilas em PDF",
      "60+ flashcards interativos",
      "Áudio nativo nas lições",
      "Para 1 criança",
      "Acesso pelo navegador",
    ],
    color: "from-sky-200 to-mint-100",
    cta: "Começar grátis por 7 dias",
    accent: "text-sky-600",
  },
  {
    id: "premium",
    icon: Crown,
    name: "Premium",
    desc: "Tudo da Lumi para a família toda aproveitar.",
    monthly: 59.9,
    yearly: 39.9,
    features: [
      "Apostilas ilimitadas (40+ temas)",
      "Todos os jogos e quizzes",
      "Modo offline no app",
      "Para até 3 crianças",
      "Relatório mensal de progresso",
      "Certificados imprimíveis",
    ],
    color: "from-grape-200 via-candy-200 to-sunny-200",
    cta: "Começar grátis agora",
    accent: "text-grape-500",
    featured: true,
  },
  {
    id: "school",
    icon: GraduationCap,
    name: "School",
    desc: "Plano para creches e escolas infantis.",
    monthly: 0,
    yearly: 0,
    customLabel: "Sob consulta",
    features: [
      "Licenças ilimitadas por turma",
      "Painel de professores",
      "Material alinhado à BNCC",
      "Suporte dedicado",
      "Treinamento online",
      "Logo da escola nos certificados",
    ],
    color: "from-mint-200 to-sky-100",
    cta: "Falar com nosso time",
    accent: "text-mint-500",
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Planos</span>
          <h2 className="heading-display mt-5 text-4xl sm:text-5xl">
            Um plano para cada{" "}
            <span className="gradient-text">jornada</span>
          </h2>
          <p className="mt-5 text-lg text-ink/70">
            Cancele quando quiser. Garantia de 7 dias para experimentar sem
            compromisso.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white p-1.5 shadow-chunk">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                !yearly ? "bg-ink text-white" : "text-ink/60"
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`relative rounded-full px-5 py-2 text-sm font-bold transition ${
                yearly ? "bg-ink text-white" : "text-ink/60"
              }`}
            >
              Anual
              <span className="absolute -right-2 -top-2 rounded-full bg-mint-300 px-2 py-0.5 text-[10px] font-bold text-mint-500 shadow-chunk">
                -33%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {plans.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative ${
                p.featured ? "lg:-mt-6 lg:scale-[1.03]" : ""
              }`}
            >
              {p.featured && (
                <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-grape-500 to-candy-400 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-pop">
                    <Sparkles className="h-3.5 w-3.5" />
                    Mais popular
                  </span>
                </div>
              )}
              <div
                className={`flex h-full flex-col rounded-[2rem] border-2 border-white bg-gradient-to-br ${p.color} p-1 ${
                  p.featured ? "border-grape-300 shadow-pop" : "shadow-chunk"
                }`}
              >
                <div className={`flex h-full flex-col rounded-[1.75rem] p-7 backdrop-blur ${p.featured ? "bg-white" : "bg-white/90"}`}>
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${p.color} ${p.accent} shadow-chunk`}
                    >
                      <p.icon className="h-6 w-6" strokeWidth={2.4} />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                      <p className="text-sm text-ink/60">{p.desc}</p>
                    </div>
                  </div>

                  <div className="mt-6">
                    {p.customLabel ? (
                      <div className="font-display text-3xl font-bold gradient-text">
                        {p.customLabel}
                      </div>
                    ) : (
                      <div className="flex items-end gap-1">
                        <span className="font-display text-2xl font-bold text-ink/60">R$</span>
                        <span className="font-display text-5xl font-bold">
                          {(yearly ? p.yearly : p.monthly).toFixed(2).replace(".", ",")}
                        </span>
                        <span className="pb-2 text-sm text-ink/60">/ mês</span>
                      </div>
                    )}
                    {!p.customLabel && yearly && (
                      <p className="text-xs font-bold text-mint-500">
                        cobrado anualmente · economia de 33%
                      </p>
                    )}
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-ink/80">
                        <span
                          className={`mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-mint-200 text-mint-500`}
                        >
                          <Check className="h-3 w-3" strokeWidth={3.4} />
                        </span>
                        <span className="text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`mt-8 w-full rounded-full py-3.5 font-display font-bold transition ${
                      p.featured
                        ? "bg-gradient-to-r from-grape-500 to-candy-400 text-white shadow-pop hover:-translate-y-0.5"
                        : "border-2 border-ink/10 bg-white text-ink hover:border-grape-300 hover:text-grape-500"
                    }`}
                  >
                    {p.cta}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-ink/50">
          🔒 Pagamento seguro · Cancele quando quiser · Garantia de 7 dias
        </p>
      </div>
    </section>
  );
}
