import type { Config } from 'tailwindcss'

const config: Config = {
    darkMode: 'class',
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Colores del logo
                primary: {
                    orange: '#FF8C42',
                    yellow: '#FFD93D',
                    red: '#C73E1D',
                },
                // Modo oscuro
                dark: {
                    bg: {
                        primary: '#0a0a0b',
                        secondary: '#1a1a1c',
                        tertiary: '#2a2a2d',
                    }
                }
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'bounce-slow': 'bounce 3s infinite',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            },
        },
    },
    plugins: [require('tailwindcss-animate')],
}

export default config