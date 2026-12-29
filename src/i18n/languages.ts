/** English is the main language and lives at the root; the others are mirrored under /pt and /es. */
export const LANGS = [
	{ code: 'en', prefix: '', label: 'English', html: 'en' },
	{ code: 'pt', prefix: '/pt', label: 'Português', html: 'pt-BR' },
	{ code: 'es', prefix: '/es', label: 'Español', html: 'es' },
] as const;

export const TRANSLATED = ['pt', 'es'] as const;
export const langPaths = () => TRANSLATED.map((lang) => ({ params: { lang } }));

/** The same page without its language prefix. */
export const bare = (path: string) => path.replace(/^\/(pt|es)(?=\/|$)/, '') || '/';
