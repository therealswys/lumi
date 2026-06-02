"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Instagram, Youtube, Facebook, Send, ArrowRight } from "lucide-react";

const cols = [
  {
    title: "Produto",
    links: [
      { label: "Apostilas", href: "#workbooks" },
      { label: "Como funciona", href: "#how" },
      { label: "Planos", href: "#pricing" },
      { label: "Para escolas", href: "#pricing" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Blog para pais", href: "#" },
      { label: "Atividades grátis", href: "#" },
      { label: "Material BNCC", href: "#" },
      { label: "Comunidade", href: "#" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre a Lumi", href: "#" },
      { label: "Carreiras", href: "#" },
      { label: "Imprensa", href: "#" },
      { label: "Contato", href: "mailto:oi@lumi.app" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <footer className="relative overflow-hidden bg-ink pt-24 text-white">
      {/* Big CTA card */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative -mb-12 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-grape-500 via-candy-400 to-sunny-400 p-10 shadow-pop sm:p-14"
        >
          <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full bg-white/20 blur-3xl" aria-hidden />
          <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-ink/20 blur-3xl" aria-hidden />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" /> Atividades gratuitas
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Receba atividades gratuitas para seu filho toda semana
              </h3>
              <p className="mt-3 max-w-md text-white/80">
                PDFs imprimíveis, dicas de pronúncia e uma missão simples para testar
                a Lumi em casa. Sem spam.
              </p>
            </div>
            <form
              onSubmit={subscribe}
              className="flex flex-col gap-3 rounded-3xl bg-white/20 p-3 shadow-pop backdrop-blur-md sm:flex-row sm:items-center"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor email"
                className="flex-1 rounded-2xl bg-white px-5 py-4 font-medium text-ink placeholder:text-ink/40 focus:outline-none focus:ring-4 focus:ring-white/40"
                required
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ink px-6 py-4 font-display font-bold text-white transition hover:-translate-y-0.5 hover:bg-grape-600"
              >
                {sent ? "Enviado ✓" : "Quero receber"}
                {!sent && <Send className="h-4 w-4" />}
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Footer body */}
      <div className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <a href="#hero" className="flex items-center gap-2">
              <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-2xl bg-white/90 p-1 shadow-pop">
                <Image
                  src="/logofoxpng.png"
                  alt="Logo Lumi"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-display text-2xl font-bold">Lumi</span>
            </a>
            <p className="mt-4 max-w-sm text-white/60">
              A plataforma de inglês infantil que torna o aprendizado mágico para
              crianças de 2 a 6 anos.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Youtube, href: "#", label: "YouTube" },
                { Icon: Facebook, href: "#", label: "Facebook" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 transition hover:border-white/30 hover:bg-white/10"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/80">
                  {c.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="group inline-flex items-center gap-1 text-sm text-white/60 transition hover:text-white"
                      >
                        {l.label}
                        <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-8 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Lumi Educação Infantil. Feito com 💛 no Brasil.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Termos</a>
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">LGPD</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
