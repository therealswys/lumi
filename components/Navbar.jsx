"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Início", href: "#hero" },
  { label: "Apostilas", href: "#workbooks" },
  { label: "Como funciona", href: "#how" },
  { label: "Planos", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "top-0 border-b border-white/40 bg-cream/80 py-2 backdrop-blur-xl"
            : "top-3 py-4 sm:top-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <a href="#hero" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 8, scale: 1.06 }}
              className="relative grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-white/85 p-1 shadow-pop ring-2 ring-sunny-200"
            >
              <Image
                src="/logofoxpng.png"
                alt="Logo Lumi"
                width={44}
                height={44}
                priority
                className="h-full w-full object-contain"
              />
            </motion.div>
            <div className="leading-none">
              <p className="font-display text-2xl font-bold text-ink">Lumi</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-grape-500">
                Kids&apos; English
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-white/60 bg-white/70 px-2 py-1.5 backdrop-blur-md md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-ink/70 transition hover:bg-grape-100 hover:text-grape-500"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#pricing"
              className="hidden rounded-full bg-gradient-to-r from-grape-500 to-candy-400 px-5 py-2.5 font-display text-sm font-semibold text-white shadow-pop transition hover:-translate-y-0.5 md:inline-flex"
            >
              Começar grátis
            </a>
            <button
              aria-label="Abrir menu"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-2xl border border-ink/10 bg-white shadow-chunk md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-cream/95 backdrop-blur-xl md:hidden"
          >
            <motion.nav
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ delay: 0.05 }}
              className="flex h-full flex-col items-center justify-center gap-3 px-6 pt-20"
            >
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                  className="font-display text-3xl font-bold text-ink"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#pricing"
                onClick={() => setOpen(false)}
                className="mt-6 btn-primary"
              >
                Começar grátis agora
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
