// Run after `pnpm build`: lists English sentences that reached /pt or /es untranslated.
import fs from 'node:fs';

const pages = ['', 'about', 'cases/ifood-decola', 'cases/gamification', 'cases/assessment', 'cases/university', 'cases/toolzz', 'cases/ilevar', 'cases/field-operations', 'cases', 'portfolio/streaming-platform'];
const dictionary = JSON.parse(fs.readFileSync('src/i18n/dictionary.json', 'utf8'));
const texts = (file) =>
	fs.readFileSync(file, 'utf8').replace(/<(script|style)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/g, '<x>').split(/<[^>]+>/).map((t) => t.replace(/&nbsp;/g, '').replace(/\s+/g, ' ').trim()).filter(Boolean);
const missing = new Set();
for (const page of pages) {
	const english = new Set(texts(`dist/${page}/index.html`));
	for (const lang of ['pt', 'es']) {
		for (const text of texts(`dist/${lang}/${page}/index.html`)) {
			// Three or more words, identical to the English page and not listed as "keep as is".
			if (english.has(text) && !dictionary[text] && text.split(' ').filter((w) => /[a-z]{3}/i.test(w)).length >= 3) missing.add(text);
		}
	}
}
console.log(missing.size ? [...missing].join('\n') : 'Nothing missing.');
