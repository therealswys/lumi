import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://lumi.app"),
  title: {
    default: "Lumi — Aprender inglês pode ser mágico ✨",
    template: "%s · Lumi",
  },
  description:
    "Apostilas, flashcards e jogos de inglês para crianças de 2 a 6 anos. Método visual, divertido e aprovado por professores e famílias.",
  keywords: [
    "inglês infantil",
    "apostilas inglês",
    "alfabetização bilíngue",
    "flashcards inglês",
    "atividades inglês para crianças",
    "pré-escola bilíngue",
  ],
  authors: [{ name: "Lumi" }],
  creator: "Lumi",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://lumi.app",
    siteName: "Lumi",
    title: "Lumi — Aprender inglês pode ser mágico ✨",
    description:
      "A plataforma que transforma o aprendizado de inglês em uma aventura colorida para crianças de 2 a 6 anos.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumi — Aprender inglês pode ser mágico ✨",
    description:
      "Apostilas, flashcards e jogos de inglês para crianças de 2 a 6 anos.",
  },
  icons: {
    icon: [
      {
        url: "/logofoxpng.png",
        type: "image/png",
      },
    ],
    shortcut: "/logofoxpng.png",
    apple: "/logofoxpng.png",
  },
};

export const viewport = {
  themeColor: "#FFFAF1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="font-body text-ink antialiased">{children}</body>
    </html>
  );
}
