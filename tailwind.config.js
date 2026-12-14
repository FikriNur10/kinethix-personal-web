/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Concept A palette; names match the "Kinethix A" colors in the Penpot library
      colors: {
        bg: "#0B0B0A",
        surface: "#151514",
        line: "#2B2B29",
        ink: "#F2F1EC",
        muted: "#8C8B85",
        accent: "#FF3B1F",
        available: "#3DDC84",
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        page: "1440px",
      },
      keyframes: {
        // The track holds two identical copies, so shifting by half loops seamlessly
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
