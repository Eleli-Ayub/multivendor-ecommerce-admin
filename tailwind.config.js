/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                'primary-olive': {
                    DEFAULT: '#637545',
                },
                'secondary-olive': {
                    DEFAULT: '#455230',
                },
                'tertiary-olive': {
                    DEFAULT: '#9BA685',
                },
                olive: {
                    100: '#f0f1e8',
                    200: '#EBEBD8',
                    300: '#dfe5d0',
                    400: '#9BA685',
                    500: '#637545',
                    600: '#455230',
                    700: '#455230',
                    800: '#455230',
                },
                black: {
                    DEFAULT: '#000000',
                    100: '#100d25',
                    200: '#090325',
                    main: '#3D362B',
                },
                green: {
                    dark: '#455230',
                    light: '#9BA685',
                },
                'gray-light': {
                    DEFAULT: '#EBEBD8',
                },

                'white-100': {
                    DEFAULT: '#f3f3f3',
                },
            },
            boxShadow: {
                card: '0px 35px 120px -15px #211e35',
                custom: '0px 4px 3px rgba(0, 0, 0, 0.3)',
            },
            backgroundImage: {
                'hero-pattern': "url('/src/assets/fotor.jpg')",
            },
            screens: {
                xs: '450px',
            },
        },

        plugins: [],
    },
};
