/** @type {import("tailwindcss").Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./data/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17110c",
        paper: "#fffdf9",
        line: "#e8dccb",
        gold: "#b6812c",
        goldDeep: "#936417",
        navy: "#285177",
        navyDeep: "#173d61"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(70, 48, 22, 0.08)"
      },
      fontFamily: {
        serifjp: ['"Yu Mincho"', '"Hiragino Mincho ProN"', "serif"],
        sansjp: ['"Yu Gothic"', '"Hiragino Kaku Gothic ProN"', "sans-serif"],
        script: ['"Times New Roman"', "serif"]
      }
    }
  },
  plugins: []
};
