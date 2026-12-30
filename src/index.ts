/** @format */

export const XERNERX_SHAPES = ['bevel', 'chamfer', 'square', 'sharp', 'squircle', 'soft', 'rounded', 'deep', 'pill'] as const;
export type XernerxShape = (typeof XERNERX_SHAPES)[number];
export const XERNERX_DEFAULT_SHAPE: XernerxShape = 'squircle';

export const XERNERX_ANIMATIONS = ['linear', 'reverse', 'ping-pong', 'pulse', 'glow', 'enter', 'none'] as const;
export type XernerxAnimate = (typeof XERNERX_ANIMATIONS)[number];
export const XERNERX_DEFAULT_ANIMATE: XernerxAnimate = 'linear';

export const XERNERX_GLOWS = ['pulse', 'static', 'soft', 'ambient', 'hover', 'none'] as const;
export type XernerxGlow = (typeof XERNERX_GLOWS)[number];
export const XERNERX_DEFAULT_GLOW: XernerxGlow = 'pulse';

export const XERNERX_DEFAULT_GRADIENT = 'accent' as const;

export const XERNERX_DEFAULT_ACCENT = '#8b7cf6' as const;
export const XERNERX_DEFAULT_ACCENT_SECONDARY = '#a855f7' as const;

export const XERNERX_GRADIENT_PRESETS = {
	journey: { from: '#8b7cf6', to: '#a855f7' },
	lavender: { from: '#8b7cf6', to: '#c084fc' },
	cosmos: { from: '#7c3aed', to: '#d946ef' },
	aurora: { from: '#10b981', to: '#38bdf8' },
	cyber: { from: '#06b6d4', to: '#6366f1' },
	sunset: { from: '#f97316', to: '#ec4899' },
	ember: { from: '#ef4444', to: '#f59e0b' },
	prism: { from: '#ec4899', to: '#8b7cf6' },
} as const;

export type XernerxGradientPresetName = keyof typeof XERNERX_GRADIENT_PRESETS;

export const XERNERX_ACCENT_PRESETS = {
	purple: '#8b7cf6',
	violet: '#7c3aed',
	indigo: '#6366f1',
	cobalt: '#2563eb',
	blue: '#3b82f6',
	sky: '#38bdf8',
	cyan: '#06b6d4',
	mint: '#2dd4bf',
	teal: '#14b8a6',
	emerald: '#10b981',
	green: '#a4b795',
	neon: '#39ff14',
	lime: '#acc813',
	yellow: '#eab308',
	amber: '#fbbf24',
	gold: '#f59e0b',
	orange: '#f97316',
	peach: '#fdba74',
	coral: '#fb7185',
	rose: '#f43f5e',
	crimson: '#dc2626',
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
	accentYellow: '#eab308',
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
	accentYellow: '#facc15',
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
	accentSecondary: '--accent-secondary',
	accentGradient: '--accent-gradient',
	accentGradientSoft: '--accent-gradient-soft',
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
	shape: '--shape',
	animate: '--animate',
	gradient: '--gradient',
	glow: '--glow',
	gradientFrom: '--gradient-from',
	gradientTo: '--gradient-to',
} as const;

/**
 * Server-safe inline script string to sync Light/Dark mode with OS/device preference before first paint (FOUC prevention).
 * Leaves `--accent` untouched so CSS-defined `:root { --accent: ... }` overrides apply cleanly without flicker.
 */
export const XERNERX_THEME_INIT_SCRIPT = `(function(){try{var mq=window.matchMedia('(prefers-color-scheme: light)');var sync=function(){var r=document.documentElement;if(mq.matches){r.classList.remove('dark');r.style.colorScheme='light';}else{r.classList.add('dark');r.style.colorScheme='dark';}};sync();if(mq.addEventListener)mq.addEventListener('change',sync);else if(mq.addListener)mq.addListener(sync);}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}})();`;

export const THEME_INIT_SCRIPT = XERNERX_THEME_INIT_SCRIPT;
