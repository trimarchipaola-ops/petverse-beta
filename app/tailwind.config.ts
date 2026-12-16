import type { Config } from "tailwindcss";

// Colori del brand PetVerse (dalla presentazione). Lovable: cambia qui per ritoccare tutta l'app.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0A12",
        card: "#17161F",
        card2: "#1F1D2B",
        line: "#2A2838",
        ink: "#F6F4FF",
        mute: "#A9A6C4",
        dim: "#77748F",
        vio: "#7C3AED",
        vio2: "#A855F7",
        pink: "#DB2777",
        hot: "#FF3EA5",
        coral: "#FB7185",
        deep: "#2A1A4D",
      },
      fontFamily: {
        display: ["Montserrat", "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      backgroundImage: {
        brand: "linear-gradient(90deg,#8B5CF6,#D946EF 55%,#FB7185)",
      },
      borderRadius: { xl2: "18px" },
      keyframes: {
        enter: { from: { opacity: "0" }, to: { opacity: "1" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        pop: { "0%": { transform: "scale(.6)", opacity: "0" }, "70%": { transform: "scale(1.08)", opacity: "1" }, "100%": { transform: "scale(1)" } },
      },
      animation: { enter: "enter .25s ease-out", float: "float 4s ease-in-out infinite", pop: "pop .45s ease-out both" },
    },
  },
  plugins: [],
} satisfies Config;
