/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        greenTW: "#93a84c",
        grayTW: "#5c5c5c",
        'sushi': {
          '50': '#f7f8ed',
          '100': '#EFF1E9',
          '200': '#d9e1b5',
          '300': '#bfcc8a',
          '400': '#a6b764',
          '500': '#93a84c',   // greenTW: "#93a84c",
          '600': '#6a7b35',
          '700': '#525f2c',
          '800': '#424d27',
          '900': '#3a4225',
          '950': '#1d2310',
        },
        'chicago': {
          '50': '#f6f6f6',
          '100': '#e7e7e7',
          '200': '#d1d1d1',
          '300': '#b0b0b0',
          '400': '#888888',
          '500': '#6d6d6d',
          '600': '#5c5c5c',   //  grayTW: "#5c5c5c",
          '700': '#4f4f4f',
          '800': '#454545',
          '900': '#3d3d3d',
          '950': '#262626',
        },
        'spindle': {
          '50': '#f4f8fb',
          '100': '#e9f0f5',
          '200': '#cddfea',
          '300': '#b2cede',
          '400': '#70a4c0',
          '500': '#4e89a9',
          '600': '#3b6f8e',
          '700': '#315973',
          '800': '#2c4c60',
          '900': '#284052',
          '950': '#1b2a36',
        },
      },
      boxShadow: {
        greenTW: "#93a84c",
      },
      listStyleType: {
        square: 'square',
      },
      fontFamily: {
        "montserrat": ["montserrat"],
        "montserrat-medium": ["montserrat-medium"],
        "montserrat-semibold": ["montserrat-semibold"],
        "montserrat-bold": ["montserrat-bold"],
      }
    },
  },
  plugins: [],
}
