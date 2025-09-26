/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Fontes inspiradas em RDR
        // Você precisará importar estas fontes no index.css
        sans: ['"Cinzel Decorative"', 'serif'], // Para títulos, algo mais "antigo"
        body: ['"Merriweather"', 'serif'], // Para o corpo do texto, legível e clássico
        // Outras opções: "Old Standard TT", "Lora", "Alegreya"
      },
      colors: {
        // Paleta de cores inspirada em RDR
        'rdr-brown-dark': '#4a2c2a', // Marrom escuro da roupa de couro
        'rdr-brown-light': '#6d453d', // Marrom mais claro
        'rdr-gold': '#d4af37',       // Detalhes dourados, fivelas
        'rdr-cream': '#f4f1de',      // Papel envelhecido, fundo claro
        'rdr-red': '#8B0000',       // Detalhes em vermelho escuro (bandanas, sangue)
        'rdr-green': '#3d5a4d',      // Verde floresta, natureza
        'rdr-gray': '#555555',      // Cinza escuro, metais
      },
backgroundImage: {
  'red-dead-texture': "url('/assets/fundo-de-chao-de-madeira_53876-88628.jpg')",
  'rdr-map': "url('/assets/zly2ggbzzey41.webp')",
}
    },
  },
  plugins: [],
}