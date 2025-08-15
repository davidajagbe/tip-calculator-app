import { plugin } from 'typescript-eslint';

/**@type {import('tailwindcss').Config}*/
export const content = ['./index.html', './src/*/.{js,ts,tsx,jsx}']
export const theme = {
    extend: {
        colors: {
            "secondary-500":'#F8F4EB',
        },
        fontFamily: {
            manrope: ['Manrope', 'sans-serif'],
        },
        fontSize: {
            quote: '24px',
        },
        screens: {
            mobile: '375px',
            desktop: '1440px',
        },
        fontWeight:(theme) =>({
            extrabolder: 800,
        }),
    },
    plugin:[],
};