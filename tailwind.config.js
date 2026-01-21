

/** @type {import('tailwindcss').Config} */
module.exports = {

    content: [
    "./index.html",
     "./src/**/*.{js,jsx,ts,tsx}",
  ],
  
  darkMode: 'class', // or 'media' or 'class'
    theme: {
    extend: {},
  },
  // variants:{
  //   extend:{
  //     display: ["dark"],
  //     opacity: ["dark"]
  //   },
  // },
  plugins: [],
};
