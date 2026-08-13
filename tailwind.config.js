/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pevid: {
          navy: '#202442',   // O azul escuro característico do logo
          yellow: '#EBB427', // O amarelo mostarda
          bg: '#F5F4EE'      // O fundo creme da imagem
        }
      }
    },
  },
  plugins: [],
}