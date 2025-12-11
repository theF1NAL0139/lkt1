// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lkt: {
          base: '#1E293B',    // Deep Steel Blue (Slate 800)
          dark: '#0F172A',    // Darker Background
          red: '#C8102E',     // Brand Accent (CTA)
          light: '#F8FAFC',   // Off-white background
          // tech: '#06B6D4', // УДАЛЕНО (Голубой)
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}