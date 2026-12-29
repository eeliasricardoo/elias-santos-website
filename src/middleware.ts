import { defineMiddleware } from 'astro:middleware';
import { translateHtml } from './i18n/translate';

/** Runs at build time too, so /pt and /es ship as plain static HTML. */
export const onRequest = defineMiddleware(async (context, next) => {
	const response = await next();
	const lang = /^\/(pt|es)(\/|$)/.exec(context.url.pathname)?.[1] as 'pt' | 'es' | undefined;
	if (!lang || !response.headers.get('content-type')?.includes('text/html')) return response;
	const html = translateHtml(await response.text(), lang);
	return new Response(html, { status: response.status, headers: response.headers });
});
