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
        "neo-yellow": "#FFDE00",
        "neo-pink": "#FF1493",
        "neo-blue": "#00C2FF",
        "neo-lime": "#B8FF00",
        "neo-orange": "#FF6B00",
        "neo-purple": "#9D4EDD",
        "neo-white": "#FFFFFF",
        // Settings specific colors (Retro Palette)
        "cream-bg": "#fcfbf7",
        "retro-blue": "#54aeff",
        "retro-pink": "#ff85c2",
        "retro-green": "#4cd964",
        "retro-yellow": "#ffcc00",
        "retro-red": "#ff4b4b",
        // Import Notes feature colors
        "electric-yellow": "#FDFF00",
        "hot-pink": "#FF00F5",
        "lime-green": "#2BFF00",
        "bright-orange": "#FF5C00",
        "electric-blue": "#001AFF",
        "bright-red": "#FF0000",
        "electric-purple": "#BF00FF",
      },
      fontFamily: {
        "sans": ["Space Grotesk", "sans-serif"],
        "display": ["Space Grotesk", "sans-serif"]
      },
      borderWidth: {
        "3": "3px",
        "4": "4px",
      },
      boxShadow: {
        "hard": "4px 4px 0px 0px #000000",
        "hard-lg": "8px 8px 0px 0px #000000",
        "hard-sm": "2px 2px 0px 0px #000000",
        // Import Notes feature shadows
        "import-hard-sm": "4px 4px 0px 0px rgba(0,0,0,1)",
        "import-hard-md": "8px 8px 0px 0px rgba(0,0,0,1)",
        "import-hard-lg": "12px 12px 0px 0px rgba(0,0,0,1)",
        // Neo-Brutalist Login
        'brutal': '4px 4px 0px 0px rgba(0,0,0,1)',
        'brutal-lg': '8px 8px 0px 0px rgba(0,0,0,1)',
      }
    },
    extend: {
      colors: {
        "off-white": "#F0F0F0",
        "hot-pink": "#FF007A",
        "vibrant-yellow": "#FFE600",
        "electric-blue": "#2E5BFF",
      },
      fontFamily: {
        "brutal": ["Archivo Black", "sans-serif"],
        "grotesk": ["Space Grotesk", "sans-serif"]
      },
    },
  },
  plugins: [],
}
