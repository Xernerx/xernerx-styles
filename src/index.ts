/** @format */

export const XERNERX_DEFAULT_ACCENT = '#8b7cf6' as const;

export const XERNERX_ACCENT_PRESETS = {
	purple: '#8b7cf6',
	violet: '#7c3aed',
	indigo: '#6366f1',
	cobalt: '#2563eb',
	blue: '#3b82f6',
	sky: '#38bdf8',
	cyan: '#06b6d4',
	mint: '#2dd4bf',
	emerald: '#10b981',
	green: '#a4b795',
	neon: '#39ff14',
	lime: '#acc813',
	yellow: '#eab308',
	gold: '#f59e0b',
	orange: '#f97316',
	peach: '#fdba74',
	coral: '#fb7185',
	crimson: '#ef4444',
	red: '#ef4444',
	berry: '#e11d48',
	pink: '#ec4899',
	magenta: '#d946ef',
	lavender: '#c084fc',
	slate: '#64748b',
	charcoal: '#27272a',
	white: '#ffffff',
	black: '#09090b',
} as const;

export type XernerxAccentPresetName = keyof typeof XERNERX_ACCENT_PRESETS;

export const XERNERX_LIGHT_TOKENS = {
	background: '#fafafa',
	foreground: '#f4f4f5',
	border: '#53535b',
	text: '#09090b',
	textMuted: '#52525b',
	accent: XERNERX_DEFAULT_ACCENT,
	accentContrast: '#fafafa',
	accentGreen: '#16a34a',
	accentOrange: '#ff6600',
	accentRed: '#ff3333',
} as const;

export const XERNERX_DARK_TOKENS = {
	background: '#09090b',
	foreground: '#18181b',
	border: '#f4f4f5',
	text: '#fafafa',
	textMuted: '#a1a1aa',
	accent: XERNERX_DEFAULT_ACCENT,
	accentContrast: '#fafafa',
	accentGreen: '#39ff14',
	accentOrange: '#ff6600',
	accentRed: '#ff3333',
} as const;

export const XERNERX_CSS_VARS = {
	background: '--background',
	foreground: '--foreground',
	border: '--border',
	text: '--text',
	textMuted: '--text-muted',
	accent: '--accent',
	accentReadable: '--accent-readable',
	accentContrast: '--accent-contrast',
	hoverAccent: '--hover-accent',
	activeAccent: '--active-accent',
	accentGreen: '--accent-green',
	accentOrange: '--accent-orange',
	accentRed: '--accent-red',
	textScale: '--text-scale',
	uiGap: '--ui-gap',
	pageWidth: '--page-width',
	uiScale: '--ui-scale',
	uiZoom: '--ui-zoom',
} as const;
