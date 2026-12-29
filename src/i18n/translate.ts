/**
 * Translates a rendered English page. Every visible string is looked up in dictionary.json
 * (English → [Portuguese, Spanish]); anything not listed (names, products, code) stays as it is.
 * After changing English copy, add the new sentence to the dictionary: `pnpm i18n:check` lists what is missing.
 */
import dictionary from './dictionary.json';

type Lang = 'pt' | 'es';
type Entry = [string, string] | [string[], string[]];
const DICT = dictionary as unknown as Record<string, Entry>;
const ATTRS = /(\s(?:alt|aria-label|title|placeholder|data-title|data-lines|data-narrow)=")([^"]*)(")/g;
const PAGES = /(\shref=")(\/(?:(?:about|cases(?:\/[\w-]+)?|portfolio\/streaming-platform)\/?)?(?:#[\w-]+)?)(")/g;

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function numbers(s: string, lang: Lang) {
	if (/^\+?\d{1,3}(,\d{3})+\+?$/.test(s)) return s.replace(/,/g, '.');
	const big = /^(\d+)(?:\.(\d+))?([Mk])(\+?)$/.exec(s);
	if (big) {
		const n = big[2] ? `${big[1]},${big[2]}` : big[1];
		const unit = big[3] === 'k' ? ' mil' : lang === 'pt' ? ' mi' : ' M';
		return n + unit + big[4];
	}
	return /^\d+\.\d+(:1)?$/.test(s) ? s.replace('.', ',') : s;
}

function lookup(raw: string, lang: Lang) {
	const key = raw.replace(/&nbsp;/g, '').replace(/\s+/g, ' ').trim();
	if (!key) return raw;
	const entry = DICT[key];
	const out = entry ? escape(entry[lang === 'pt' ? 0 : 1] as string) : numbers(key, lang);
	if (out === key) return raw;
	const nbsp = /&nbsp;\s*$/.test(raw) ? '&nbsp;' : '';
	return raw.match(/^\s*/)![0] + out + nbsp + raw.match(/\s*$/)![0];
}

function tag(source: string, lang: Lang, htmlLang: string) {
	if (source.startsWith('<html')) return source.replace(/\slang="[^"]*"/, ` lang="${htmlLang}"`);
	let out = source.replace(ATTRS, (_, open, value, close) => {
		if (/data-(lines|narrow)=/.test(open)) {
			const entry = DICT[`@${value}`];
			return entry ? open + escape(JSON.stringify(entry[lang === 'pt' ? 0 : 1])) + close : open + value + close;
		}
		return open + lookup(value, lang) + close;
	});
	if (/^<meta (name|property)="(description|og:title|og:description|twitter:title|twitter:description)"/.test(out)) {
		out = out.replace(/(content=")([^"]*)(")/, (_, a, v, b) => a + lookup(v, lang) + b);
	}
	// Keep the reader inside their language; links marked data-nolang (the switcher) are left alone.
	if (out.startsWith('<a ') && !out.includes('data-nolang')) out = out.replace(PAGES, (_, a, path, b) => `${a}/${lang}${path === '/' ? '' : path.replace(/^\/#/, '#')}${b}`);
	return out;
}

export function translateHtml(html: string, lang: Lang) {
	const htmlLang = lang === 'pt' ? 'pt-BR' : 'es';
	return html
		.split(/(<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]+>)/)
		.map((part, i) => {
			if (i % 2 === 0) return lookup(part, lang);
			if (/^<(!--|script|style)/.test(part)) return part;
			return tag(part, lang, htmlLang);
		})
		.join('');
}
