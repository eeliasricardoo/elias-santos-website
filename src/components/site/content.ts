// All site copy lives here. Rule: no metric that Elias has not confirmed.

export const EMAIL = 'eeliasricardoo@gmail.com';
export const CALENDLY = 'https://calendly.com/eeliasricardoo';
export const SOCIAL = [
	{ label: 'LinkedIn', href: 'https://linkedin.com/in/eeliasricardoo' },
	{ label: 'GitHub', href: 'https://github.com/eeliasricardoo' },
	{ label: 'Instagram', href: 'https://instagram.com/eeliasricardoo' },
];

export interface Client { name: string; logo: string; w: number; h: number; scale?: number }

/** Toolzz first: his longest job, and its cases now sit on /cases, so the logo belongs here. Solvedex: name and logo only, never its clients or products. */
export const COMPANIES: Client[] = [
	{ name: 'Toolzz', logo: 'toolzz', w: 700, h: 170 },
	{ name: 'Stanley Black & Decker', logo: 'stanley-black-decker', w: 697, h: 72, scale: 0.85 },
	{ name: 'Oliver Agency', logo: 'oliver', w: 900, h: 158 },
	{ name: 'Trailmerge', logo: 'trailmerge', w: 900, h: 199 },
	{ name: 'Solvedex', logo: 'solvedex', w: 900, h: 125 },
	{ name: 'Zurich', logo: 'zurich', w: 891, h: 206 },
	{ name: 'Superbid', logo: 'superbid', w: 900, h: 204 },
	{ name: 'Stellantis', logo: 'stellantis', w: 900, h: 191, scale: 1.15 },
	{ name: 'Serasa Experian', logo: 'serasa-experian', w: 649, h: 274, scale: 1.1 },
];

export const NUMBERS: { value: string; label: string; source: string; href?: string }[] = [
	{ value: '1.3M', label: 'certificates issued through iFood Decola', source: 'Source: iFood, on Terra',
		href: 'https://www.terra.com.br/noticias/ifood-oferece-educacao-para-16-mil-entregadores-e-familiares,acbca7a4d99cab523da2570be61e425exhy866kg.html' },
	{ value: '335k', label: 'delivery couriers and partner restaurants trained', source: 'Source: Toolzz blog',
		href: 'https://blog.toolzz.net/blog/news-ifood-capacita-335-mil-parceiros-com-toolzz-lxp-e-ia-e9da5b2a/' },
	{ value: '6+', label: 'years of experience in product design', source: 'SaaS, fintech, healthcare, EdTech and AI' },
	{ value: '923', label: 'active users on a product I built alone', source: 'Streaming platform, built end to end with AI' },
];

/* The home strip leaves the iFood Decola numbers to the Toolzz card right below it. */
export const HOME_NUMBERS: typeof NUMBERS = [
	NUMBERS[3],
	{ value: '607', label: 'components in the design system I built', source: 'ilevar, in Figma' },
	{ value: '115', label: 'students on my own SaaS', source: 'ilevar, live today' },
	NUMBERS[2],
];

export type DemoKind = 'certificate' | 'ranking' | 'weights' | 'stories' | 'plans';

export interface Block {
	label: string;
	text?: string[];
	items?: { title: string; text: string }[];
}

/** Official Toolzz images on a 1760×1040 sand stage, in /cases. */
export interface Shot { src: string; alt: string; caption: string }
export interface Video { id: string; title: string; cover: string; length: string; caption: string }

const SHOT = {
	toolzz: { src: 'toolzz', alt: 'The same Toolzz platform in three brands: iFood Decola in red, B3 in navy and Ágora in green', caption: 'iFood Decola, B3 and Ágora (Bradesco), all on the Toolzz platform.' },
	decola: { src: 'decola', alt: 'iFood Decola home on desktop and phone, with stories and recommended courses for couriers', caption: 'iFood Decola for couriers, on the web and in the app.' },
	phones: { src: 'decola-phones', alt: 'Two phone screens from iFood Decola: a daily learning trail at 25% and a reward of 500 points', caption: 'The daily trail and the reward at the end of it.' },
	live: { src: 'live', alt: 'Live class on Toolzz with two students on camera and an open chat', caption: 'A live class on Toolzz, with students on camera and chat.' },
} satisfies Record<string, Shot>;

export interface CaseStudy {
	slug: string;
	index: string;
	name: string;
	/** Uppercase poster lines, wide and narrow screens. */
	poster: string[];
	title: string;
	hook: string;
	/* Giant numbers in place of the title on the card. */
	big?: { value: string; label: string }[];
	/** One line under the title. */
	lead?: string;
	demo?: DemoKind;
	/** Real screens. The first one is the cover; the rest go further down the case page. */
	shots: Shot[];
	video?: Video;
	facts?: { value: string; label: string }[];
	blocks: Block[];
	/** The ugly before and what replaced it, shown after the block named `after`. */
	compare?: { at: string; title: string; beforeLabel?: string; afterLabel?: string; before: string[]; after: string[]; note: string };
}

export const CASES: CaseStudy[] = [
	{
		slug: 'ifood-decola',
		index: '01',
		name: 'iFood Decola',
		poster: ['iFood', 'Decola'],
		title: 'Learning between deliveries.',
		hook: '1.3M certificates and counting.',
			demo: 'certificate',
		shots: [SHOT.decola, SHOT.phones],
		video: { id: 'KcplHivqe8I', title: 'Delivery de Vantagens: iFood Decola', cover: 'decola-logo', length: '1:08', caption: 'Official video by iFood para Entregadores, in Portuguese.' },
		facts: [
			{ value: '1.3M', label: 'certificates issued since 2021' },
			{ value: '335k', label: 'couriers and partner restaurants trained' },
			{ value: '62k+', label: 'people completing at least one course' },
			{ value: '130+', label: 'courses' },
		],
		compare: {
			at: 'The problem',
			title: 'The trap, and the way out',
			beforeLabel: 'The default way',
			afterLabel: 'Decola',
			before: ['A catalog of 130+ courses', 'No clear next step', 'Built for people at desks', 'No reason to come back'],
			after: ['A trail with a next step', 'Story-style lessons', 'XP, coins and badges', 'A certificate worth sharing'],
			note: 'Training only works if people finish it, so every screen had to earn the next tap.',
		},
		blocks: [
			{
				label: 'The context',
				text: [
					"iFood is Brazil's largest food delivery platform. Decola is its official training program for delivery couriers and partner restaurants — people who learn on a phone, in short breaks, often with little formal education behind them. The program runs on Toolzz's learning platform. I was part of the design team behind that platform from 2022 to 2025, working directly on iFood demands.",
				],
			},
			{
				label: 'The problem',
				text: [
					"Training only works if people finish it. Couriers don't sit at desks. Courses had to be short, visual, rewarding, and impossible to get lost in. Every extra tap, every confusing screen, costs completion — and completion is the whole point of the program.",
				],
			},
			{
				label: 'My role',
				text: [
					'Product design on the platform layer: learning trails, gamification (ranking, points, badges), certificates, the video player and its menu, story-style video lessons, and client-specific demands that came from iFood itself, including redesign work they requested. I designed with the PO, validated with clients before development, and personally reviewed the built screens before release.',
				],
			},
			{
				label: 'Key decisions',
				items: [
					{ title: 'Story-style lessons.', text: 'We brought the format people already know from social apps into training: short vertical video, tap to continue. No learning curve for the interface itself.' },
					{ title: 'Gamification as the engine.', text: "Ranking, XP, coins and badges weren't decoration. They were the reason to come back tomorrow. The public Decola case cites exactly this: missions, badges, points and rankings." },
					{ title: 'Certificates that feel earned.', text: "Certificate design with the student's name, course and hours — a document people screenshot and share. Pride is a retention mechanic." },
					{ title: 'Trails, not catalogs.', text: 'Mandatory and personalized trails tell the learner "your next step is this one" instead of dumping 130 courses on them.' },
				],
			},
			{
				label: 'The outcome',
				text: [
					"Decola has issued more than 1.3 million certificates since 2021 and trained over 335,000 couriers and partner restaurants, with 62,000+ people completing at least one of 130+ courses (iFood/Toolzz, 2026). I didn't do that alone — no designer does. I was part of the design that made it possible, feature by feature, release by release. Everything I shipped went live, and it worked.",
				],
			},
		],
	},
	{
		slug: 'university',
		index: '02',
		name: 'University + enterprise clients',
		poster: ['University', '+ clients'],
		title: 'The university ran on exceptions.',
		hook: 'I designed for them.',
		lead: "Research first: how a university's pain became shipped features.",
			demo: 'stories',
		shots: [SHOT.live],
		/* This case is written and drawn in UniversityStudy.astro. */
		blocks: [],
	},
];

/** On the home page. The page is ToolzzCase.astro. */
export const MAIN_CASE: CaseStudy = {
	slug: 'toolzz',
	index: '01',
	name: 'Toolzz',
	poster: ['Toolzz'],
	title: '1.3M certificates. 3,000+ companies.',
	hook: 'One platform.',
	/* The first two are iFood Decola's public numbers; the third is from Toolzz's own site and blog, 2026. */
	big: [
		{ value: '1.3M', label: 'certificates issued on iFood Decola' },
		{ value: '335k', label: 'couriers and partner restaurants trained' },
		{ value: '3,000+', label: 'companies on Toolzz today' },
	],
	shots: [SHOT.toolzz],
	blocks: [],
};
