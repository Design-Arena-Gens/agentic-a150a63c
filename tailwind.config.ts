import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(224 45% 2%)",
        surface: "hsl(224 32% 12%)",
        accent: "hsl(281 78% 60%)",
        accentSoft: "hsl(281 78% 60% / 0.15)",
        prose: "hsl(220 16% 92%)",
        proseMuted: "hsl(220 12% 60%)",
        success: "hsl(146 70% 40%)",
        warning: "hsl(34 94% 50%)"
      }
    }
  },
  plugins: []
};

export default config;
