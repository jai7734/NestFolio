import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        mist: "#eef3f6",
        moss: "#4f6f52",
        coral: "#c35d4b",
        gold: "#c79b3b",
      },
    },
  },
  plugins: [],
};

export default config;

