/* Drives the half-pipe scene: one 9s run, posed joint by joint. */
type P = [number, number];
/* Joints relative to the board, feet at y = -9, up is negative. */
interface Pose {
	head: P; neck: P; hip: P;
	kneeF: P; footF: P; kneeB: P; footB: P;
	elbowF: P; handF: P; elbowB: P; handB: P;
}

const RIDE: Pose = { head: [3, -68], neck: [2, -56], hip: [-1, -35], kneeF: [15, -27], footF: [13, -9], kneeB: [-16, -26], footB: [-13, -9], elbowF: [17, -49], handF: [30, -45], elbowB: [-13, -48], handB: [-27, -44] };
const CROUCH: Pose = { head: [10, -52], neck: [7, -42], hip: [-5, -25], kneeF: [17, -25], footF: [13, -9], kneeB: [-19, -21], footB: [-13, -9], elbowF: [21, -34], handF: [32, -26], elbowB: [-12, -36], handB: [-26, -34] };
const GRAB: Pose = { head: [8, -55], neck: [5, -44], hip: [-6, -28], kneeF: [17, -34], footF: [13, -9], kneeB: [-20, -22], footB: [-13, -9], elbowF: [13, -27], handF: [3, -7], elbowB: [-15, -55], handB: [-22, -72] };
const FLAIL: Pose = { head: [-2, -66], neck: [-1, -54], hip: [0, -34], kneeF: [20, -30], footF: [28, -12], kneeB: [-14, -22], footB: [-30, -18], elbowF: [20, -62], handF: [30, -78], elbowB: [-18, -60], handB: [-26, -76] };
const DOWN: Pose = { head: [-34, -13], neck: [-24, -10], hip: [-3, -7], kneeF: [11, -23], footF: [24, -5], kneeB: [16, -7], footB: [33, -5], elbowF: [-22, -28], handF: [-10, -38], elbowB: [-33, -3], handB: [-46, -3] };
const KNEEL: Pose = { head: [8, -55], neck: [4, -44], hip: [-5, -24], kneeF: [15, -28], footF: [15, -5], kneeB: [-12, -6], footB: [-30, -5], elbowF: [17, -34], handF: [17, -25], elbowB: [-13, -30], handB: [-18, -16] };
const CHEER: Pose = { ...RIDE, head: [2, -70], elbowF: [20, -66], handF: [27, -84], elbowB: [-17, -66], handB: [-24, -84] };

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const blend = (a: Pose, b: Pose, t: number): Pose =>
	Object.fromEntries(Object.entries(a).map(([k, v]) => {
		const to = b[k as keyof Pose];
		return [k, [mix(v[0], to[0], t), mix(v[1], to[1], t)]];
	})) as unknown as Pose;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

/* The riding surface: left transition, flat, right transition. Returns the board centre and its tilt. */
const ARC = 141.4;
const FLAT = 180;
const END = ARC * 2 + FLAT;
function surface(s: number) {
	let x: number, y: number, a: number;
	if (s < ARC) {
		const k = s / 90;
		x = 110 - 90 * Math.cos(k); y = 110 + 90 * Math.sin(k); a = Math.PI / 2 - k;
	} else if (s < ARC + FLAT) {
		x = 110 + (s - ARC); y = 200; a = 0;
	} else {
		const k = (s - ARC - FLAT) / 90;
		x = 290 + 90 * Math.sin(k); y = 110 + 90 * Math.cos(k); a = -k;
	}
	return { x: x + Math.sin(a) * 9, y: y - Math.cos(a) * 9, a: (a * 180) / Math.PI };
}

interface Frame {
	pose: Pose;
	x: number; y: number; a: number;
	face: number;
	board: { x: number; y: number; a: number; flip: number };
	trick: string; score: string; meter: number; phase: 'again' | 'fall' | 'up'; sparks: number;
}

export const DURATION = 9;
export function frame(t: number): Frame {
	const make = (pose: Pose, x: number, y: number, a: number, face: number, more: Partial<Frame> = {}): Frame => ({
		pose, x, y, a, face, board: { x, y, a, flip: 1 }, trick: '', score: '0', meter: 0.25, phase: 'again', sparks: 0, ...more,
	});
	if (t < 1.8) { // drop in and cross the pipe
		const p = smooth(span(t, 0, 1.8));
		const at = surface(p * END);
		return make(blend(RIDE, CROUCH, Math.sin(Math.PI * p)), at.x, at.y, at.a, 1, { trick: 'DROP IN', meter: 0.25 + p * 0.45 });
	}
	if (t < 2.9) { // first try: the board gets away
		const p = span(t, 1.8, 2.9);
		const x = 371 - 46 * p;
		const y = 110 - 220 * p * (1 - p) + 40 * p * p;
		const lost = smooth(span(p, 0.5, 1));
		return make(blend(blend(RIDE, GRAB, smooth(span(p, 0, 0.4))), FLAIL, lost), x, y, -90 + 60 * p, 1, {
			board: { x: x + 28 * lost, y: y + 6 * lost, a: -90 - 200 * lost, flip: Math.cos(p * Math.PI * 3) },
			trick: 'KICKFLIP', meter: 0.7,
		});
	}
	if (t < 4.2) { // bail
		const p = span(t, 2.9, 4.2);
		const hit = smooth(span(p, 0, 0.4));
		const bounce = Math.abs(Math.sin(p * Math.PI * 3)) * 16 * (1 - p);
		const x = mix(325, 235, smooth(p));
		const y = mix(150, 191, hit) - bounce;
		return make(blend(FLAIL, DOWN, hit), x, y, mix(-30, 0, hit), 1, {
			board: { x: mix(353, 316, smooth(p)), y: mix(125, 191, hit), a: mix(-290, -360, hit), flip: 1 },
			trick: 'BAIL!', meter: 0.7 * (1 - p), phase: 'fall',
		});
	}
	if (t < 5.5) { // get up, the board comes back
		const p = span(t, 4.2, 5.5);
		const first = smooth(span(p, 0.1, 0.5));
		const second = smooth(span(p, 0.55, 0.9));
		const pose = blend(blend(DOWN, KNEEL, first), RIDE, second);
		const back = smooth(span(p, 0.2, 0.85));
		return make(pose, 235, 191, 0, 1, { board: { x: mix(316, 235, back), y: 191, a: 0, flip: 1 }, trick: 'GET UP', meter: 0.1, phase: 'up' });
	}
	if (t < 6.4) { // go again, pumping up the wall
		const p = span(t, 5.5, 6.4);
		const from = ARC + 125;
		const at = surface(from + (END - from) * p * p);
		return make(blend(RIDE, CROUCH, Math.sin(Math.PI * p)), at.x, at.y, at.a, 1, { trick: 'TRY AGAIN', meter: 0.1 + p * 0.9 });
	}
	if (t < 7.8) { // the big one
		const p = span(t, 6.4, 7.8);
		const x = 371 - 30 * Math.sin(Math.PI * p);
		const y = 110 - 215 * p * (1 - p);
		const grab = smooth(span(p, 0.08, 0.3)) * (1 - smooth(span(p, 0.72, 0.95)));
		const spin = Math.cos(smooth(span(p, 0.12, 0.88)) * Math.PI * 2);
		const a = -90 - 30 * Math.sin(Math.PI * p);
		return make(blend(RIDE, GRAB, grab), x, y, a, spin, {
			board: { x, y, a, flip: Math.cos(smooth(span(p, 0.1, 0.6)) * Math.PI * 4) },
			trick: '360 FLIP + GRAB', score: Math.round(12500 * span(p, 0.1, 0.9)).toLocaleString('en-US'), meter: 1,
		});
	}
	// landed
	const p = span(t, 7.8, 9);
	const at = surface(mix(END, ARC + 90, 1 - (1 - p) * (1 - p)));
	return make(blend(CROUCH, CHEER, smooth(span(p, 0.25, 0.6))), at.x, at.y, at.a, -1, {
		trick: 'LANDED IT!', score: '12,500', meter: 1, sparks: p < 0.45 ? 1 - p / 0.45 : 0,
	});
}

const path = (...pts: P[]) => `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}`;
const along = (a: P, b: P, t: number): P => [mix(a[0], b[0], t), mix(a[1], b[1], t)];

function draw(root: Element, f: Frame) {
	const set = (sel: string, name: string, value: string) => root.querySelector(sel)?.setAttribute(name, value);
	const s = f.pose;
	const bone = (name: string, d: string) => set(`[data-b="${name}"]`, 'd', d);
	bone('torso', path(s.neck, s.hip));
	for (const side of ['F', 'B'] as const) {
		const knee = s[`knee${side}`], foot = s[`foot${side}`], elbow = s[`elbow${side}`], hand = s[`hand${side}`];
		const shoulder = along(s.neck, s.hip, 0.12);
		bone(`leg${side}`, path(s.hip, knee, foot));
		bone(`shoe${side}`, path([foot[0] - 3, foot[1]], [foot[0] + 5, foot[1]]));
		bone(`pad${side}`, path(knee, [knee[0] + 0.1, knee[1]]));
		bone(`arm${side}`, path(shoulder, elbow, hand));
		bone(`sleeve${side}`, path(shoulder, along(shoulder, elbow, 0.6)));
	}
	set('[data-b="head"]', 'transform', `translate(${s.head[0]} ${s.head[1]})`);
	const thin = (v: number) => (Math.abs(v) < 0.15 ? (v < 0 ? -0.15 : 0.15) : v);
	set('.rider', 'transform', `translate(${f.x} ${f.y}) rotate(${f.a}) scale(${Math.abs(f.face) < 0.4 ? (f.face < 0 ? -0.4 : 0.4) : f.face} 1)`);
	set('.board', 'transform', `translate(${f.board.x} ${f.board.y}) rotate(${f.board.a})`);
	set('.deck', 'transform', `scale(1 ${thin(f.board.flip)})`);
	set('.sparks', 'transform', `translate(${f.x} ${f.y}) rotate(${f.a}) scale(${1 + (1 - f.sparks) * 0.6})`);
	set('.sparks', 'opacity', String(f.sparks));
	set('.hud-meter', 'width', String(Math.max(0, 80 * f.meter)));
	const text = (sel: string, value: string) => { const el = root.querySelector(sel); if (el && el.textContent !== value) el.textContent = value; };
	text('.hud-trick', f.trick);
	text('.hud-score', f.score);
}

document.querySelectorAll<HTMLElement>('.sk').forEach((root) => {
	const card = root.closest<HTMLElement>('article');
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let t = still ? 7.1 : 0;
	let visible = false;
	let last = 0;
	const show = () => {
		const f = frame(t);
		draw(root, f);
		if (card) still ? delete card.dataset.phase : (card.dataset.phase = f.phase);
	};
	show();
	if (still) return;
	const tick = (now: number) => {
		if (!visible) return;
		const paused = root.closest('.ab-still');
		if (!paused && last) t = (t + Math.min(0.1, (now - last) / 1000)) % DURATION;
		last = now;
		if (!paused) show();
		requestAnimationFrame(tick);
	};
	new IntersectionObserver(([entry]) => {
		const was = visible;
		visible = entry.isIntersecting;
		last = 0;
		if (visible && !was) requestAnimationFrame(tick);
	}).observe(root);
});
