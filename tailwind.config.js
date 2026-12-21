/** @type {import('tailwindcss').Config} */
export default {
  // hover só em dispositivos com mouse: no toque não fica "preso"
  future: { hoverOnlyWhenSupported: true },
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070d09",
        night: "#101b14",
        forest: "#27392c",
        olive: "#58694f",
        sage: "#a4ad9b",
        bone: "#dedfd3",
        paper: "#eeede3",
        clay: "#55483A",
        primary: {
          light: "#A8B89A",
          DEFAULT: "#617A55",
          dark: "#354F3A",
          pale: "#E8E8DC",
        },
      },
      fontFamily: {
        heading: ["Geist", "system-ui", "sans-serif"],
        display: ["Instrument Serif", "Georgia", "serif"],
      },
      fontSize: {
        display: ['clamp(40px, 7vw, 100px)', { lineHeight: '0.95', letterSpacing: '-0.015em' }],
        title: ['clamp(34px, 5.2vw, 72px)', { lineHeight: '1', letterSpacing: '-0.01em' }],
        lead: ['clamp(18px, 1.6vw, 23px)', { lineHeight: '1.5' }],
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-strong': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      keyframes: {
        // menu de idioma: nasce do botão, rápido
        pop: {
          from: { opacity: '0', transform: 'scale(0.96) translateY(-4px)' },
          to: { opacity: '1', transform: 'none' },
        },
        // única entrada orquestrada da página: o nome na abertura
        rise: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        pop: 'pop 150ms cubic-bezier(0.23, 1, 0.32, 1)',
        rise: 'rise 900ms cubic-bezier(0.23, 1, 0.32, 1) both',
      },
      letterSpacing: {
        widest2: "0.3em",
      },
    },
  },
  plugins: [],
};
