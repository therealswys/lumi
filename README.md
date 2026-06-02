# Lumi — Aprender inglês pode ser mágico ✨

Plataforma de apostilas, flashcards e jogos de inglês para crianças de **2 a 6 anos**.
Landing page completa construída com **Next.js 14**, **TailwindCSS**, **Framer Motion** e **Lucide Icons**.

## ✨ Stack

- **Next.js 14** (App Router)
- **React 18**
- **TailwindCSS 3** com tema customizado (paleta pastel + animações de blob, bobble, sparkle, marquee)
- **Framer Motion 11** — animações de entrada, hover, layout e tabs
- **Lucide React** — ícones consistentes
- **Google Fonts**: Fredoka (display) + Nunito (corpo)

## 📁 Estrutura

```
english-kids/
├── app/
│   ├── layout.jsx        # metadata SEO/OG, fontes, body shell
│   ├── page.jsx          # composição da home
│   └── globals.css       # tokens, utilities, components
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── TrustStrip.jsx
│   ├── Benefits.jsx
│   ├── HowItWorks.jsx
│   ├── Workbooks.jsx     # filtros + grid animado
│   ├── Interactive.jsx   # flashcards + quiz + matching
│   ├── Testimonials.jsx
│   ├── Pricing.jsx       # toggle mensal/anual
│   ├── FAQ.jsx           # accordion
│   ├── Footer.jsx        # newsletter + links
│   ├── Mascot.jsx        # mascote SVG animado
│   └── FloatingShapes.jsx
├── tailwind.config.js
├── next.config.mjs
├── postcss.config.js
├── jsconfig.json
└── package.json
```

## 🚀 Como rodar

Pré-requisitos: **Node.js 18.17+** ou **20+**.

```powershell
# Na pasta do projeto
cd english-kids

# instalar dependências
npm install

# rodar em modo dev
npm run dev
```

Abra **http://localhost:3000** no navegador.

### Build de produção

```powershell
npm run build
npm run start
```

## 🎨 Paleta

| Token        | Uso                                  |
|--------------|--------------------------------------|
| `sky-*`      | Azul claro — calma, confiança        |
| `grape-*`    | Roxo suave — mágico, principal       |
| `candy-*`    | Rosa — diversão, destaques           |
| `mint-*`     | Verde menta — sucesso, recompensa    |
| `sunny-*`    | Amarelo pastel — energia, alegria    |
| `coral-*`    | Coral — calor, frutas                |
| `cream`      | Fundo principal (`#FFFAF1`)          |
| `ink`        | Texto/contraste (`#1F1B3A`)          |

## 🧩 Seções

1. **Hero** — headline com sublinhado animado, mascote SVG (Lumi the fox), letras voadoras, chips flutuantes, badges de prova social
2. **Trust Strip** — marquee de escolas parceiras
3. **Benefits** — 6 cards coloridos com hover wiggle
4. **How it works** — 4 passos conectados por SVG dashed path animado
5. **Workbooks** — grid filtrável (8 apostilas) com `AnimatePresence` em layout shift
6. **Interactive** — tab switcher com 3 demos reais: cartão 3D que vira, quiz com feedback, jogo de pareamento
7. **Testimonials** — 4 cards + faixa de stats agregados
8. **Pricing** — 3 planos (Starter, Premium destacado, School) com toggle anual/mensal
9. **FAQ** — accordion sticky com 6 perguntas
10. **Footer** — newsletter funcional (mock) + links + redes sociais

## ♿ Acessibilidade

- Contraste verificado em texto/CTA principal
- Botões grandes e tap targets ≥ 44px
- Estados de foco visíveis nos inputs
- `aria-label` nos botões só com ícone
- Estrutura semântica com `header`, `section`, `footer`, `figure/figcaption`

## 📱 Responsivo

Mobile-first. Breakpoints principais: `sm` (640px), `md` (768px), `lg` (1024px). Menu mobile em fullscreen com animação stagger.

## 🔍 SEO

- Metadata completa (title template, description, keywords)
- Open Graph + Twitter Cards
- `lang="pt-BR"` no `<html>`
- Tipografia carregada via `next/font` (otimizada e self-hosted)

---

Feito com 💛 — pronto para virar produto real.
