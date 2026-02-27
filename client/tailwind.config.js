/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                poppins: ["Poppins", "sans-serif"],
            },
            colors: {
                cream: "#F8F3ED",
                brown: {
                    dark: "#2C1810",
                    mid: "#5C3D2E",
                    light: "#A0785A",
                },
            },
        },
    },
    plugins: [],
};
