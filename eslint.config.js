export default [
	{
		files: ['**/*.{js,jsx,ts,tsx,astro}'],
		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
			ecmaFeatures: {
				jsx: true,
			},
		},
		rules: {
				'react/react-in-jsx-scope': 'off',
				'react/prop-types': 'off',
				'@typescript-eslint/no-unused-vars': [
						'warn',
						{
								argsIgnorePattern: '^_',
						},
				],
				'@typescript-eslint/no-explicit-any': 'warn',
				'astro/no-set-html-directive': 'off',
		},
	},
	{
		files: ['**/*.astro'],
		plugins: ['astro'],
		rules: {
				'astro/no-set-html-directive': 'off',
		},
	},
	{
		ignores: ['dist', '.astro', 'node_modules'],
	},
];
