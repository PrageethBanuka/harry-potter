export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#f5ecd9',
        gold: '#d4af37',
      },
      fontFamily: {
        medieval: ['"MedievalSharp"', 'serif'],
      },
    },
  },
  plugins: [],
};
