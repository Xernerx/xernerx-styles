/** @format */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { XERNERX_ACCENT_PRESETS, XERNERX_CSS_VARS, XERNERX_DARK_TOKENS, XERNERX_DEFAULT_ACCENT, XERNERX_LIGHT_TOKENS } from '../src/index';

describe('@xernerx/styles', () => {
	it('exports all 30 official Xernerx accent presets', () => {
		expect(Object.keys(XERNERX_ACCENT_PRESETS)).toHaveLength(30);
		expect(XERNERX_ACCENT_PRESETS.purple).toBe(XERNERX_DEFAULT_ACCENT);
		expect(XERNERX_LIGHT_TOKENS.background).toBe('#fafafa');
		expect(XERNERX_DARK_TOKENS.background).toBe('#09090b');
		expect(XERNERX_CSS_VARS.accentReadable).toBe('--accent-readable');
	});

	it('includes modular CSS files with expected tokens and themes', () => {
		const root = resolve(import.meta.dirname, '..');
		const tokens = readFileSync(resolve(root, 'tokens.css'), 'utf8');
		const globals = readFileSync(resolve(root, 'globals.css'), 'utf8');
		const cosmetics = readFileSync(resolve(root, 'cosmetics.css'), 'utf8');

		expect(tokens).toContain('--accent: #8b7cf6;');
		expect(tokens).toContain('html.dark');
		expect(globals).toContain("@import './tokens.css';");
		expect(globals).toContain('.text-\\(--accent\\)');
		expect(cosmetics).toContain("html[data-surface-style='crystal']");
		expect(cosmetics).toContain("html[data-overlay-skin='hud_tactical']");
		expect(cosmetics).toContain(".rounded-md, .rounded-sm, .rounded-none, [class*='corner-shape']");
		expect(cosmetics).toContain("html[data-surface-style='crystal'] :is(.rounded-3xl, .rounded-2xl, [class*='corner-shape'], [data-xrx-surface]).backdrop-blur-md");
	});
});
