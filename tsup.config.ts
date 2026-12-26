/** @format */

import { defineConfig } from 'tsup';

export default defineConfig({
	entry: ['src/index.ts'],
	splitting: false,
	sourcemap: true,
	dts: true,
	clean: true,
	format: ['esm', 'cjs'],
	tsconfig: 'tsconfig.json',
	treeshake: true,
	target: 'es2022',
	skipNodeModulesBundle: true,
});
