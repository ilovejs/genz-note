/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // --- Merged Color Palette ---

        // Neo-Brutalist (Library & Global)
        "neo-yellow": "#FFDE00",
        "neo-pink": "#FF1493",
        "neo-blue": "#00C2FF",
        "neo-lime": "#B8FF00",
        "neo-orange": "#FF6B00",
        "neo-purple": "#9D4EDD",
        "neo-white": "#FFFFFF",

        // UI Foundation (Login)
        "off-white": "#F0F0F0",
        "hot-pink": "#FF007A",
        "vibrant-yellow": "#FFE600",
        "electric-blue": "#2E5BFF",

        // Retro (Settings)
        "cream-bg": "#fcfbf7",
        "retro-blue": "#54aeff",
        "retro-pink": "#ff85c2",
        "retro-green": "#4cd964",
        "retro-yellow": "#ffcc00",
        "retro-red": "#ff4b4b",

        // Legacy / Specific
        "electric-yellow": "#FDFF00",
        "lime-green": "#2BFF00",
        "bright-orange": "#FF5C00",
        "bright-red": "#FF0000",
        "electric-purple": "#BF00FF",

        // Mappings for Note Details (Aliased to Keep Consistency)
        'nb-blue': '#0066ff',    // Unique shade, keeping for now
        'nb-light-blue': '#67E8F9',
        'nb-green': '#CCFF00',
        'nb-orange': '#FFA500',
        'nb-pink': '#FF99CC',
        'nb-yellow': '#FACC15',
        'nb-purple': '#C084FC',
      },
      fontFamily: {
        "sans": ["Space Grotesk", "sans-serif"],
        "display": ["Space Grotesk", "sans-serif"],
        "brutal": ["Archivo Black", "sans-serif"],
        "grotesk": ["Space Grotesk", "sans-serif"]
      },
      borderWidth: {
        "3": "3px",
        "4": "4px",
      },
      boxShadow: {
        // Primary Design System Shadow
        "hard": "4px 4px 0px 0px #000000",
        "hard-lg": "8px 8px 0px 0px #000000",
        "hard-sm": "2px 2px 0px 0px #000000",

        // Legacy / Specific variations
        "import-hard-sm": "4px 4px 0px 0px rgba(0,0,0,1)",
        "import-hard-md": "8px 8px 0px 0px rgba(0,0,0,1)",
        "import-hard-lg": "12px 12px 0px 0px rgba(0,0,0,1)",
        'brutal': '4px 4px 0px 0px rgba(0,0,0,1)',
        'brutal-lg': '8px 8px 0px 0px rgba(0,0,0,1)',
      }
    },
  },
  plugins: [],
}
