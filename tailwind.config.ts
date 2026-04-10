import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // This tells Tailwind to look inside the src folder for your files
    "./src/**/*.{js,ts,jsx,tsx,mdx}", 
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#06020A",
        gold: "#D4AF37",
        royal: "#6A0DAD",
      },
      fontFamily: {
        syncopate: ["var(--font-syncopate)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;