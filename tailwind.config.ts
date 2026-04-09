import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",    // Add this!
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",  // Add this!
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // Add this!
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        airpark: {
          purple: "#6B00C2",
          gold: "#FFD700",
          ink: "#140022"
        }
      },
      backgroundImage: {
        "afro-pattern":
          "radial-gradient(circle at 25% 25%, rgba(255,215,0,0.12) 0 2px, transparent 2px), radial-gradient(circle at 75% 75%, rgba(107,0,194,0.1) 0 2px, transparent 2px)"
      }
    }
  },
  plugins: []
};

export default config;