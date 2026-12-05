import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = [
	...nextCoreWebVitals,
	{
		rules: {
			// New React Compiler rules from eslint-plugin-react-hooks v7 (Next 16)
			'react-hooks/set-state-in-effect': 'warn',
			'react-hooks/refs': 'warn',
		},
	},
	{
		ignores: ['.next/**', 'node_modules/**', 'out/**', 'next-env.d.ts'],
	},
]

export default eslintConfig
