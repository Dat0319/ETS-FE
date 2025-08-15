/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          950: "#082f49",
        },
        dark: {
          DEFAULT: "#C0802B",
        },
        text: {
          primary: "#0D1B3C", // Màu chữ chính
          secondary: "#707070", // Màu chữ phụ
          muted: "#6b7280", // Màu chữ mờ
          light: "#9ca3af", // Màu chữ nhạt
          white: "#ffffff", // Màu chữ trắng
        },
        background: {
          primary: "#FAFAFA", // Màu nền chính
          secondary: "#f3f4f6", // Màu nền phụ
          dark: "#C0802B", // Màu nền tối
        },
        secondary: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
      borderColor: {
        DEFAULT: "#CED4DA",
      },
      // fontFamily: {
      //   sans: ['Inter', 'system-ui', 'sans-serif'],
      // },
      fontSize: {
        sm: ["0.75rem", { lineHeight: "1rem" }],
        base: ["0.875rem", { lineHeight: "1.25rem" }],
        xl: ["1rem", { lineHeight: "1.5rem" }],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out",
        "slide-in-from-top-full": "slide-in-from-top-full 0.5s ease-out",
        "slide-out-to-top-full": "slide-out-to-top-full 0.5s ease-out",
        "slide-in-from-left-full": "slide-in-from-left-full 0.5s ease-out",
        "slide-out-to-left-full": "slide-out-to-left-full 0.5s ease-out",
        "slide-in-from-right-full": "slide-in-from-right-full 0.5s ease-out",
        "slide-out-to-right-full": "slide-out-to-right-full 0.5s ease-out",
        "slide-in-from-bottom-full": "slide-in-from-bottom-full 0.5s ease-out",
        "slide-out-to-bottom-full": "slide-out-to-bottom-full 0.5s ease-out",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-from-top-full": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(0)" },
        },
        "slide-out-to-top-full": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-100%)" },
        },
        "slide-in-from-left-full": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "slide-out-to-left-full": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
        "slide-in-from-right-full": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "slide-out-to-right-full": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(100%)" },
        },
        "slide-in-from-bottom-full": {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
        "slide-out-to-bottom-full": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/aspect-ratio"),
  ],
};
