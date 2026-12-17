// Cores ligadas às variáveis de tema (escuro/claro) de scripts/app.src.css
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: { extend: {
    fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], titulo: ['Poppins', 'Inter', 'system-ui', 'sans-serif'] },
    colors: {
  "slate": {
    "50": "rgb(var(--c-s50) / <alpha-value>)",
    "100": "rgb(var(--c-s100) / <alpha-value>)",
    "200": "rgb(var(--c-s200) / <alpha-value>)",
    "300": "rgb(var(--c-s300) / <alpha-value>)",
    "400": "rgb(var(--c-s400) / <alpha-value>)",
    "500": "rgb(var(--c-s500) / <alpha-value>)",
    "600": "rgb(var(--c-s600) / <alpha-value>)",
    "700": "rgb(var(--c-s700) / <alpha-value>)"
  },
  "green": {
    "50": "rgb(var(--c-g50) / <alpha-value>)",
    "100": "rgb(var(--c-g100) / <alpha-value>)",
    "200": "rgb(var(--c-g200) / <alpha-value>)",
    "700": "rgb(var(--c-g700) / <alpha-value>)",
    "800": "rgb(var(--c-g800) / <alpha-value>)"
  },
  "emerald": {
    "100": "rgb(var(--c-e100) / <alpha-value>)",
    "700": "rgb(var(--c-e700) / <alpha-value>)"
  },
  "red": {
    "100": "rgb(var(--c-r100) / <alpha-value>)",
    "600": "rgb(var(--c-r600) / <alpha-value>)",
    "700": "rgb(var(--c-r700) / <alpha-value>)"
  },
  "amber": {
    "50": "rgb(var(--c-a50) / <alpha-value>)",
    "100": "rgb(var(--c-a100) / <alpha-value>)",
    "200": "rgb(var(--c-a200) / <alpha-value>)",
    "700": "rgb(var(--c-a700) / <alpha-value>)",
    "800": "rgb(var(--c-a800) / <alpha-value>)"
  },
  "orange": {
    "100": "rgb(var(--c-o100) / <alpha-value>)",
    "300": "rgb(var(--c-o300) / <alpha-value>)",
    "700": "rgb(var(--c-o700) / <alpha-value>)"
  },
  "blue": {
    "50": "rgb(var(--c-b50) / <alpha-value>)",
    "100": "rgb(var(--c-b100) / <alpha-value>)",
    "700": "rgb(var(--c-b700) / <alpha-value>)"
  },
  "brand": {
    "DEFAULT": "#F26B1D",
    "50": "rgb(var(--c-br50) / <alpha-value>)",
    "700": "rgb(var(--c-br700) / <alpha-value>)"
  },
  "marinho": "rgb(var(--c-ink) / <alpha-value>)",
  "card": "rgb(var(--c-card) / <alpha-value>)",
  "fundo": "rgb(var(--c-bg) / <alpha-value>)"
}
  } }
};
