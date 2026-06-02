"use client";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const items = [
  {
    name: "Marina S.",
    role: "Mãe da Sofia, 4 anos",
    avatar: "https://i.pravatar.cc/120?img=47",
    rating: 5,
    text: "A Sofia pede para fazer as atividades antes de dormir. Em 2 meses ela já reconhece os animais e cores em inglês. As ilustrações são lindas e as apostilas ficaram lindas impressas!",
    tag: "Mãe",
    color: "bg-candy-100",
  },
  {
    name: "Prof. Beatriz",
    role: "Educadora · Pré II",
    avatar: "https://i.pravatar.cc/120?img=44",
    rating: 5,
    text: "Adotei a Lumi nas minhas aulas e o engajamento subiu absurdo. Os áudios em inglês nativo e o material visual ajudam até quem ainda não lê. Recomendo a todas as colegas.",
    tag: "Professora",
    color: "bg-sky-100",
  },
  {
    name: "Rodrigo & Lis",
    role: "Pais de gêmeos, 5 anos",
    avatar: "https://i.pravatar.cc/120?img=12",
    rating: 5,
    text: "Investimento que vale cada centavo. A interface é segura, sem anúncios bizarros e a experiência é mágica. As crianças disputam o tablet pra brincar com a raposa Lumi.",
    tag: "Pais",
    color: "bg-mint-100",
  },
  {
    name: "Escolinha Florescer",
    role: "Equipe pedagógica",
    avatar: "https://i.pravatar.cc/120?img=32",
    rating: 5,
    text: "A plataforma escolar nos dá relatórios por turma e atividades já alinhadas à BNCC. Os pais elogiam toda semana — virou diferencial competitivo da escola.",
    tag: "Escola",
    color: "bg-sunny-100",
  },
];

const stats = [
  { num: "12.4k+", label: "Famílias ativas" },
  { num: "240+", label: "Escolas parceiras" },
  { num: "4.9★", label: "Avaliação média" },
  { num: "98%", label: "Renovam o plano" },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-grape-50/40 to-cream py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Depoimentos</span>
          <h2 className="heading-display mt-5 text-4xl sm:text-5xl">
            Quem usa a Lumi <span className="gradient-text">se apaixona</span>
          </h2>
          <p className="mt-5 text-lg text-ink/70">
            Pais, mães e professores compartilham o que mudou na rotina das crianças.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className={`relative flex flex-col rounded-3xl border border-white/80 ${t.color} p-6 shadow-chunk`}
            >
              <Quote className="h-8 w-8 text-grape-400" />
              <blockquote className="mt-3 flex-1 text-ink/80">
                {t.text}
              </blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-white/60 pt-4">
                <img
                  src={t.avatar}
                  alt=""
                  className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-chunk"
                />
                <div className="flex-1">
                  <figcaption className="font-display font-bold text-ink">
                    {t.name}
                  </figcaption>
                  <p className="text-xs text-ink/60">{t.role}</p>
                </div>
                <div className="flex gap-0.5 text-sunny-400">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5" fill="currentColor" />
                  ))}
                </div>
              </div>
              <span className="absolute -top-2 right-4 rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-pop">
                {t.tag}
              </span>
            </motion.figure>
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-white/80 bg-white/60 p-8 shadow-soft backdrop-blur sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold gradient-text">
                {s.num}
              </div>
              <p className="mt-1 text-sm font-bold text-ink/60">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
