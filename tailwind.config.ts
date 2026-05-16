import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "Geist",
          "PingFang SC",
          "Noto Sans SC",
          "Microsoft YaHei",
          "system-ui",
          "sans-serif"
        ],
        display: [
          "Space Grotesk",
          "Inter",
          "PingFang SC",
          "Noto Sans SC",
          "system-ui",
          "sans-serif"
        ],
        serifcn: [
          "Noto Serif SC",
          "Songti SC",
          "STSong",
          "serif"
        ],
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"]
      },
      colors: {
        void: "#050505",
        ink: "#0B0B0F",
        electric: "#5EEBFF",
        aurora: "#8B5CF6",
        moss: "#4ADE80",
        ember: "#F59E0B"
      },
      boxShadow: {
        glow: "0 0 40px rgba(94, 235, 255, 0.22)",
        warm: "0 0 44px rgba(245, 158, 11, 0.24)"
      }
    }
  },
  plugins: []
};

export default config;
