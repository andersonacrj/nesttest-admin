import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#667EEA",
        accent: "#764BA2",
        brandBlue: "#2F80ED",
        teal: "#30D5C8"
      },
      boxShadow: { soft: "0 10px 30px rgba(102,126,234,0.15)" }
    }
  },
  plugins: []
};
export default config;
