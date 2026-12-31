const still = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/* ——— Elastic type ——— */
const STOPS = [50, 75, 100, 125, 150];

interface Line {
	el: HTMLElement;
	ink: HTMLElement;
	/** Text width at 100px for each stop of the width axis. */
	widths: number[];
	/** How far an accent (Õ, Ñ) rises above the caps, as a share of the cap height. */
	over: number;
}

class Elastic {
	lines: Line[] = [];
	focus = 0;
	goal = 0;
	pull = 0;
	pullGoal = 1;
	W = 0;
	H = 0;
	cap = 0.7;
	/** Baseline offset of a zero-height line box, in em. */
	drop = 0.35;
	visible = false;
	frame = 0;

	constructor(public root: HTMLElement) {
		new ResizeObserver(() => this.measure()).observe(root);
		new IntersectionObserver(([e]) => {
			this.visible = e.isIntersecting;
			if (this.visible) this.wake();
		}).observe(root);
		if (!still.matches) {
			// The line under the pointer gets tall; the others make room.
			root.addEventListener('pointermove', (e) => {
				this.goal = clamp((e.clientY - root.getBoundingClientRect().top) / this.H) * this.lines.length - 0.5;
				this.wake();
			});
			root.addEventListener('pointerleave', () => {
				this.goal = this.lines.length - 1;
				this.wake();
			});
		}
	}

	measure() {
		const W = this.root.clientWidth;
		const H = this.root.clientHeight;
		if (W === this.W && H === this.H) return;
		this.W = W;
		this.H = H;
		const words: string[] = JSON.parse((W < 560 ? this.root.dataset.narrow : this.root.dataset.lines)!);
		this.root.classList.add('is-live');
		this.root.replaceChildren();
		this.lines = words.map((w) => {
			const el = document.createElement('span');
			el.className = 'ex-line';
			const ink = document.createElement('span');
			ink.textContent = w;
			el.append(ink);
			this.root.append(el);
			ink.style.fontSize = '100px';
			const widths = STOPS.map((s) => {
				ink.style.fontStretch = `${s}%`;
				return ink.offsetWidth;
			});
			return { el, ink, widths, over: 0 };
		});
		const g = document.createElement('canvas').getContext('2d')!;
		g.font = '800 100px "Anybody Variable"';
		const m = g.measureText('H');
		this.cap = m.actualBoundingBoxAscent / 100 || 0.7;
		this.lines.forEach((l, i) => {
			const over = g.measureText(l.ink.textContent!.toUpperCase()).actualBoundingBoxAscent / 100 / this.cap - 1;
			l.over = i && over > 0.05 ? over : 0;
		});
		this.drop = (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 200;
		this.goal = this.lines.length - 1;
		if (this.pull === 0) this.focus = 0;
		// Off-screen type still needs its final layout.
		this.render(true);
	}

	/** Picks the width-axis value that makes the line fill `w` at cap height `h`. */
	fit(line: Line, w: number, h: number) {
		const size = h / this.cap;
		const want = (w / size) * 100;
		let stretch = want <= line.widths[0] ? 50 : 150;
		for (let i = 0; i < STOPS.length - 1; i++) {
			const [a, b] = [line.widths[i], line.widths[i + 1]];
			if (want >= a && want <= b) stretch = STOPS[i] + ((want - a) / (b - a || 1)) * 25;
		}
		const real = stretch === 50 ? line.widths[0] : stretch === 150 ? line.widths[4] : want;
		line.ink.style.fontSize = `${size}px`;
		line.ink.style.fontStretch = `${stretch.toFixed(1)}%`;
		line.ink.style.transform = `translateY(${(-this.drop * size).toFixed(1)}px) scaleX(${(want / real).toFixed(4)})`;
		line.el.style.height = `${h}px`;
		line.el.style.marginTop = `${h * line.over}px`;
	}

	render(force = false) {
		if (!force) this.frame = 0;
		if ((!this.visible && !force) || !this.lines.length) return;
		let busy = false;
		const ease = still.matches ? 1 : 0.11;
		this.focus += (this.goal - this.focus) * ease;
		this.pull += (this.pullGoal - this.pull) * ease * 0.6;
		const n = this.lines.length;
		const gap = parseFloat(getComputedStyle(this.root).rowGap) || 0;
		const share = this.lines.map((_, i) => 1 + this.pull * 1.35 * Math.exp(-((i - this.focus) ** 2) / 0.7));
		const total = share.reduce((a, b, i) => a + b * (1 + this.lines[i].over), 0);
		this.lines.forEach((l, i) => this.fit(l, this.W, ((this.H - gap * (n - 1)) * share[i]) / total));
		busy = Math.abs(this.goal - this.focus) > 0.002 || Math.abs(this.pullGoal - this.pull) > 0.004;
		if (busy) this.wake();
	}

	wake() {
		if (!this.frame) this.frame = requestAnimationFrame(() => this.render());
	}
}

document.fonts.load('800 100px "Anybody Variable"').then(() => {
	document.querySelectorAll<HTMLElement>('[data-elastic]').forEach((el) => new Elastic(el));
});

/* ——— Marquee ——— */
document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((m) => {
	const b = m.querySelector('button')!;
	b.addEventListener('click', () => b.setAttribute('aria-pressed', String(m.classList.toggle('is-paused'))));
});

/* ——— Video: swap the cover for the player on click ——— */
document.querySelectorAll<HTMLElement>('[data-video]').forEach((box) => {
	box.querySelector('button')!.addEventListener('click', () => {
		const player = document.createElement('iframe');
		player.src = `https://www.youtube-nocookie.com/embed/${box.dataset.video}?autoplay=1&rel=0`;
		player.title = box.dataset.title!;
		player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
		player.referrerPolicy = 'strict-origin-when-cross-origin';
		box.replaceChildren(player);
		player.focus();
	});
});

/* ——— Demos ——— */
const ORD = ['1st', '2nd', '3rd', '4th'];

document.querySelectorAll<HTMLElement>('[data-demo]').forEach((demo) => {
	const status = demo.querySelector<HTMLElement>('[data-status]');
	const kind = demo.dataset.demo;

	if (kind === 'certificate') {
		const name = demo.querySelector<HTMLElement>('[data-name]')!;
		const input = demo.querySelector('input')!;
		input.addEventListener('input', () => {
			name.textContent = input.value.trim() || 'Your name';
			demo.classList.toggle('is-signed', !!input.value.trim());
		});
	}

	if (kind === 'ranking') {
		const rows = [...demo.querySelectorAll<HTMLElement>('li')];
		const you = rows.find((r) => 'you' in r.dataset)!;
		const btn = demo.querySelector<HTMLButtonElement>('[data-xp-add]')!;
		btn.addEventListener('click', () => {
			const done = Number(you.dataset.xp) >= 190;
			const xp = done ? 110 : Number(you.dataset.xp) + 30;
			you.dataset.xp = String(xp);
			you.querySelector('b')!.textContent = `${xp} XP`;
			you.style.setProperty('--w', String(xp / 260));
			const order = [...rows].sort((a, b) => Number(b.dataset.xp) - Number(a.dataset.xp));
			order.forEach((r, i) => r.style.setProperty('--i', String(i)));
			const place = order.indexOf(you);
			demo.classList.remove('is-pop');
			void demo.offsetWidth;
			if (!done) demo.classList.add('is-pop');
			status!.textContent = place ? `+30 XP. You're ${ORD[place]}` : "You're 1st. See you tomorrow.";
			if (done) status!.textContent = "You're 4th";
			btn.textContent = place ? 'Finish a lesson' : 'Play again';
		});
	}

	if (kind === 'weights') {
		const rows = [...demo.querySelectorAll<HTMLElement>('li')];
		const update = () => {
			const w = rows.map((r) => Number(r.dataset.weight));
			const sum = w.reduce((a, b) => a + b, 0);
			rows.forEach((r, i) => {
				r.querySelector('output')!.textContent = String(w[i]);
				r.querySelector<HTMLButtonElement>('[data-step="-1"]')!.disabled = w[i] === 0;
			});
			const math = rows.map((r, i) => `${r.dataset.score}×${w[i]}`).join(' + ');
			const grade = rows.reduce((a, r, i) => a + Number(r.dataset.score) * w[i], 0) / 10;
			demo.classList.toggle('is-ok', sum === 10);
			status!.replaceChildren();
			const big = document.createElement('b');
			big.textContent = sum === 10 ? `Grade ${Number(grade.toFixed(2))}` : `${sum} of 10`;
			status!.append(big, sum === 10 ? `(${math}) ÷ 10` : sum < 10 ? `Weights must sum to 10. Add ${10 - sum}.` : `Weights must sum to 10. Remove ${sum - 10}.`);
		};
		rows.forEach((r) =>
			r.querySelectorAll('button').forEach((b) =>
				b.addEventListener('click', () => {
					r.dataset.weight = String(clamp(Number(r.dataset.weight) + Number(b.dataset.step), 0, 10));
					update();
				}),
			),
		);
		update();
	}

	if (kind === 'plans') {
		const unit = demo.querySelector('[data-unit]')!;
		demo.addEventListener('change', (e) => (unit.textContent = (e.target as HTMLInputElement).value));
	}

	if (kind === 'stories') {
		const list = demo.querySelector('ol')!;
		let order = [...list.children] as HTMLElement[];
		const place = () => order.forEach((r, i) => {
			r.style.setProperty('--i', String(i));
			r.querySelector('button')!.disabled = i === 0;
		});
		order.forEach((row) =>
			row.querySelector('button')!.addEventListener('click', (e) => {
				const i = order.indexOf(row);
				if (i < 1) return;
				[order[i - 1], order[i]] = [order[i], order[i - 1]];
				// Reading order has to follow what is on screen.
				list.insertBefore(row, order[i]);
				(e.currentTarget as HTMLElement).focus();
				place();
				status!.textContent = `First to build: ${order[0].querySelector('span')!.textContent}`;
			}),
		);
		place();
	}
});

/* ——— Scroll motion: numbers count up, cards rise a little. Only for what is still below the fold. ——— */
if (!still.matches) {
	const count = (el: HTMLElement, from: number) => {
		const text = el.dataset.value!;
		// "1.3M", "335 mil", "1,123" and "6+" keep their own prefix, decimals and suffix.
		const [, prefix, digits, suffix] = text.match(/^(\D*)([\d.,]*\d)(.*)$/s)!;
		const cut = digits.match(/[.,](\d{1,2})$/);
		const places = cut ? cut[1].length : 0;
		const end = Number(digits.replace(/\D/g, '')) / 10 ** places;
		const ink = el.querySelector<HTMLElement>('[aria-hidden]')!;
		const t0 = performance.now();
		const tick = (now: number) => {
			const p = clamp((now - t0) / 1100);
			const n = end * (from + (1 - from) * (1 - (1 - p) ** 4));
			ink.textContent = p === 1 ? text : prefix + n.toLocaleString(document.documentElement.lang, { minimumFractionDigits: places, maximumFractionDigits: places }) + suffix;
			if (p < 1) requestAnimationFrame(tick);
		};
		requestAnimationFrame(tick);
	};
	const seen = new IntersectionObserver((entries) => {
		entries.filter((e) => e.isIntersecting).forEach((e) => {
			const el = e.target as HTMLElement;
			seen.unobserve(el);
			if (el.dataset.value) count(el, el.dataset.count === 'hero' ? 0.6 : 0);
			else el.classList.remove('is-below');
		});
	}, { rootMargin: '0px 0px -8% 0px' });
	document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
		// Assistive tech always reads the final number.
		const text = el.textContent!.trim();
		el.dataset.value = text;
		const sr = document.createElement('span');
		sr.className = 'sr-only';
		sr.textContent = text;
		const ink = document.createElement('span');
		ink.setAttribute('aria-hidden', 'true');
		ink.textContent = text;
		el.replaceChildren(sr, ink);
		seen.observe(el);
	});
	document.querySelectorAll<HTMLElement>('[data-in]').forEach((el) => {
		if (el.getBoundingClientRect().top < innerHeight) return;
		el.classList.add('is-below');
		seen.observe(el);
	});
}

/* ——— Covers: play only on screen, drift with the scroll and the pointer. ——— */
const covers = [...document.querySelectorAll<HTMLElement>('[data-cover]')];
const live = new Set<HTMLElement>();
const at = new Map<HTMLElement, { mx: number; my: number; gx: number; gy: number }>();
const face = document.querySelector<HTMLElement>('.hero-face');
let queued = 0;
const drift = () => {
	queued = 0;
	let busy = false;
	live.forEach((el) => {
		const m = at.get(el)!;
		m.mx += (m.gx - m.mx) * 0.09;
		m.my += (m.gy - m.my) * 0.09;
		busy ||= Math.abs(m.gx - m.mx) + Math.abs(m.gy - m.my) > 0.004;
		el.style.setProperty('--mx', m.mx.toFixed(3));
		el.style.setProperty('--my', m.my.toFixed(3));
		if (el === face) return;
		const r = el.getBoundingClientRect();
		// 0 once the cover is centred, 1 while it is still a screen below.
		el.style.setProperty('--p', clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1, 1).toFixed(3));
	});
	if (busy) queueDrift();
};
const queueDrift = () => { queued ||= requestAnimationFrame(drift); };
const onScreen = new IntersectionObserver((entries) => {
	entries.forEach((e) => {
		const el = e.target as HTMLElement;
		el.classList.toggle('is-on', e.isIntersecting);
		if (still.matches) return;
		if (e.isIntersecting) live.add(el);
		else live.delete(el);
	});
	queueDrift();
}, { rootMargin: '10% 0px' });
[...covers, ...(face ? [face] : [])].forEach((el) => {
	at.set(el, { mx: 0, my: 0, gx: 0, gy: 0 });
	onScreen.observe(el);
	if (still.matches || !matchMedia('(hover: hover)').matches) return;
	const zone = el.closest<HTMLElement>('.case--link, .hero') ?? el;
	const m = at.get(el)!;
	zone.addEventListener('pointermove', (e) => {
		const r = zone.getBoundingClientRect();
		m.gx = ((e.clientX - r.left) / r.width) * 2 - 1;
		m.gy = ((e.clientY - r.top) / r.height) * 2 - 1;
		queueDrift();
	});
	zone.addEventListener('pointerleave', () => { m.gx = m.gy = 0; queueDrift(); });
});

/* ——— A sentence that inks in word by word while it scrolls up. ——— */
const words = [...document.querySelectorAll<HTMLElement>('[data-words]')].map((p) => {
	if (still.matches) return null;
	const spans = p.textContent!.trim().split(/\s+/).map((w) => Object.assign(document.createElement('span'), { className: 'w', textContent: w }));
	p.replaceChildren(...spans.flatMap((s, i) => (i ? [' ', s] : [s])));
	return { p, spans };
});
const ink = () => words.forEach((w) => {
	if (!w) return;
	const r = w.p.getBoundingClientRect();
	const done = clamp((innerHeight * 0.92 - r.top) / (innerHeight * 0.4));
	w.spans.forEach((s, i) => s.classList.toggle('on', i < done * w.spans.length));
});
if (!still.matches) {
	addEventListener('scroll', () => { queueDrift(); ink(); }, { passive: true });
	addEventListener('resize', () => { queueDrift(); ink(); });
	ink();
}
