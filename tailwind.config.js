/** @type {import('tailwindcss').Config} */

const swatches = {
  old_lace: {
    DEFAULT: "#FFF6E9",
    100: "#623900",
    200: "#c47200",
    300: "#ffa527",
    400: "#ffce89",
    500: "#fff6e9",
    600: "#fff8ef",
    700: "#fffaf3",
    800: "#fffcf7",
    900: "#fffdfb",
  },
  pistachio: {
    DEFAULT: "#bcd979",
    100: "#29350f",
    200: "#52691e",
    300: "#7c9e2c",
    400: "#a2ca43",
    500: "#bcd979",
    600: "#c9e093",
    700: "#d7e8ae",
    800: "#e4f0c9",
    900: "#f2f7e4",
  },
  olivine: {
    DEFAULT: "#9dad6f",
    100: "#202415",
    200: "#41492a",
    300: "#616d3f",
    400: "#829153",
    500: "#9dad6f",
    600: "#b1bd8d",
    700: "#c5ceaa",
    800: "#d8dec6",
    900: "#ecefe3",
  },
  raisin_black: {
    DEFAULT: "#272422",
    100: "#080707",
    200: "#0f0e0d",
    300: "#171514",
    400: "#1f1c1b",
    500: "#272422",
    600: "#554e4a",
    700: "#847a73",
    800: "#ada6a1",
    900: "#d6d3d0",
  },
  walnut_brown: {
    DEFAULT: "#5e574d",
    100: "#131210",
    200: "#26231f",
    300: "#39352f",
    400: "#4c473e",
    500: "#5e574d",
    600: "#847a6c",
    700: "#a49c90",
    800: "#c2bdb5",
    900: "#e1deda",
  },
};

module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}",
  ],
  // presets: [require("nativewind/preset")],
  theme: {
    fontWeight: {},
    extend: {
      fontFamily: {
        light: '"GeneralSansLight"',
        normal: '"GeneralSans"',
        medium: '"GeneralSansMedium"',
        semibold: '"GeneralSansSemibold"',
        bold: '"GeneralSansBold"',
      },
      colors: {
        ...swatches,
        primary: {
          DEFAULT: swatches.olivine[600],
          dark: swatches.olivine[200],
        },
      },
    },
  },
  plugins: [],
};
