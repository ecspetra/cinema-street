import type { Config } from 'tailwindcss'

const config: Config = {
	content: [
		'./src/**/*.{js,ts,jsx,tsx,mdx}',
		'./node_modules/react-tailwindcss-datepicker/dist/index.esm.js',
	],
	theme: {
		extend: {
			colors: {
				rose: {
					500: '#ff485a',
					600: '#ff485a',
					900: '#7a1f33',
				},
				gray: {
					300: '#d3d0dc',
					400: '#b4b0c0',
					500: '#928e9f',
					600: '#34323c',
					700: '#272629',
					800: '#1d1d1d',
					900: '#111111',
					950: '#000000',
				},
				coral: { DEFAULT: '#ff485a', light: '#ff6b79', ink: '#16050a' },
				dusk: {
					DEFAULT: '#251e40',
					blue: '#576cc5',
					violet: '#736bc1',
				},
				logo: '#e11d48',
			},
			fontFamily: {
				sans: ['Montserrat', 'sans-serif'],
				logo: ['Manrope', 'sans-serif'],
			},
			spacing: {
				header: 'var(--header-height)',
				gutter: 'var(--gutter)',
			},
			borderRadius: {
				DEFAULT: '10px',
				md: '10px',
				lg: '16px',
				'3xl': '9999px',
			},
			fontSize: {
				xs: ['0.8125rem', { lineHeight: '1.25rem' }],
				sm: ['0.875rem', { lineHeight: '1.4rem' }],
				base: ['0.9375rem', { lineHeight: '1.7' }],
			},
			backgroundImage: {
				wash: 'linear-gradient(180deg, #000000 0%, rgb(37 30 64 / 0.3) 34%, #000000 68%, #000000 100%)',
			},
			boxShadow: {
				popup: '0 18px 40px rgb(0 0 0 / 0.6)',
				poster: '0 24px 48px rgb(0 0 0 / 0.55)',
			},
			gridTemplateColumns: {
				cards: 'repeat(auto-fill, minmax(170px, 1fr))',
				nav: '1fr auto 1fr',
			},
		},
	},
	plugins: [],
}

export default config
