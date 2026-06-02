/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-fredoka)", "system-ui", "sans-serif"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
      colors: {
        cream: "#FFFAF1",
        ink: "#1F1B3A",
        sky: {
          50: "#EFF8FF",
          100: "#DCEFFF",
          200: "#B8DEFF",
          300: "#7DC4FF",
          400: "#4FA9FB",
          500: "#1E8DEC",
          600: "#1972C2",
        },
        grape: {
          50: "#F4F0FF",
          100: "#E8DEFF",
          200: "#D2BFFF",
          300: "#B79BFF",
          400: "#9B79FF",
          500: "#7C5BF5",
          600: "#5F40D6",
        },
        mint: {
          50: "#EFFCF6",
          100: "#D4F8E8",
          200: "#A7EFD0",
          300: "#74E1B5",
          400: "#41CD93",
          500: "#22B077",
        },
        sunny: {
          50: "#FFFAEB",
          100: "#FFF1C4",
          200: "#FFE291",
          300: "#FFD15B",
          400: "#FFB72E",
          500: "#F59A0B",
        },
        candy: {
          50: "#FFF1F8",
          100: "#FFD9EC",
          200: "#FFB1DA",
          300: "#FF82BF",
          400: "#FB55A1",
          500: "#E83386",
        },
        coral: {
          50: "#FFF3F0",
          100: "#FFD9D0",
          200: "#FFB29F",
          300: "#FF8A6F",
          400: "#FF6A4A",
          500: "#EE4A29",
        },
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(124, 91, 245, 0.18)",
        pop: "0 18px 50px -16px rgba(255, 130, 191, 0.45)",
        chunk: "0 8px 0 0 rgba(31, 27, 58, 0.08)",
        "chunk-grape": "0 8px 0 0 rgba(95, 64, 214, 0.18)",
        "chunk-candy": "0 8px 0 0 rgba(232, 51, 134, 0.22)",
        "chunk-mint": "0 8px 0 0 rgba(34, 176, 119, 0.22)",
        "chunk-sunny": "0 8px 0 0 rgba(245, 154, 11, 0.22)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
        blob: "60% 40% 55% 45% / 50% 60% 40% 50%",
      },
      backgroundImage: {
        "grid-pattern":
          "radial-gradient(circle at 1px 1px, rgba(124, 91, 245, 0.12) 1px, transparent 0)",
        "dots-pattern":
          "radial-gradient(circle, rgba(255, 209, 91, 0.6) 1.5px, transparent 1.5px)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        wiggle: "wiggle 3s ease-in-out infinite",
        spinSlow: "spin 18s linear infinite",
        blob: "blob 14s ease-in-out infinite",
        bobble: "bobble 2.4s ease-in-out infinite",
        pop: "pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        sparkle: "sparkle 2.4s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        wiggle: {
          "0%,100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        blob: {
          "0%,100%": { borderRadius: "60% 40% 55% 45% / 50% 60% 40% 50%" },
          "33%": { borderRadius: "40% 60% 30% 70% / 55% 35% 65% 45%" },
          "66%": { borderRadius: "55% 45% 70% 30% / 35% 60% 40% 65%" },
        },
        bobble: {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-6px) rotate(2deg)" },
        },
        pop: {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        sparkle: {
          "0%,100%": { opacity: "0.3", transform: "scale(0.85)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
