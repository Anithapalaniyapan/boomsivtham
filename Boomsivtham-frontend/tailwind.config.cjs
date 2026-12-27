module.exports = {
  content: ["./index.html", "./src/**/*.{tsx,ts}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        royal: "#2146C7",
        cream: "#FFF7E8",
        beige: "#FAF3E6",
        ivory: "#FFFAF1",
        navy: "#142655",
      },
    },
  },
};
