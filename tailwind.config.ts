import type { Config } from 'tailwindcss'

const config: Config = {
	content: [
		// Class names also live in hooks and handlers (modals, for example)
		'./src/**/*.{js,ts,jsx,tsx,mdx}',
		'./node_modules/react-tailwindcss-datepicker/dist/index.esm.js',
	],
	theme: {
		extend: {
			// Dusk palette. The app's components already use the rose and gray
			// scales, so remapping them here restyles every page at once.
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
				dusk: { DEFAULT: '#251e40', blue: '#576cc5', violet: '#736bc1' },
			},
			// Softer corners across the app: controls and images use the
			// default, larger surfaces use lg, pills use 3xl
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
			screens: {
				md: '768px',
				lg: '1024px',
				xl: '1280px',
			},
		},
	},
	plugins: [],
}
export default config
