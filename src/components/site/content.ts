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
	{ value: '6+ years', label: 'of experience in product design', source: 'SaaS, fintech, healthcare, EdTech and AI' },
	{ value: '923', label: 'active users on a product I built alone', source: 'Streaming platform, built end to end with AI' },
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
	decola: { src: 'decola', alt: 'iFood Decola home on desktop and phone, with stories and recommended courses for couriers', caption: 'iFood Decola for couriers, on the web and in the app.' },
	phones: { src: 'decola-phones', alt: 'Two phone screens from iFood Decola: a daily learning trail at 25% and a reward of 500 points', caption: 'The daily trail and the reward at the end of it.' },
	gamification: { src: 'gamification', alt: 'Gamified learning trail on Toolzz, drawn as a path of courses and videos surrounded by badges', caption: 'The gamified trail: courses and videos as a path, with badges along the way.' },
	player: { src: 'course-player', alt: 'Toolzz course player with the lesson list beside the video', caption: 'The course player on the Toolzz LMS, rebuilt in English.' },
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
		slug: 'gamification',
		index: '02',
		name: 'Gamification',
		poster: ['Gamifi', 'cation'],
		title: 'Ranking, badges and points.',
		hook: 'The reason students come back.',
			demo: 'ranking',
		shots: [SHOT.gamification, SHOT.phones],
		compare: {
			at: 'The problem',
			title: 'From a list to a reason to return',
			before: ['A list of courses', 'No ranking visibility', 'No way to opt in', 'Dropout'],
			after: ['A gamified trail', 'Points at the moment of effort', 'Opt-in ranking with filters', 'A reason to come back'],
			note: 'A list does not motivate anyone. Progress you can see does.',
		},
		blocks: [
			{ label: 'The context', text: ["Toolzz sells a learning platform to companies that train thousands of employees, couriers, sellers and students. The number one enemy is dropout. Content alone doesn't hold people; progress you can see does."] },
			{ label: 'The problem', text: ['A course catalog is a list. Lists don\'t motivate. We needed a system that turned "I should study" into "I\'m almost at the next level" — across very different clients, from iFood couriers to bank employees.'] },
			{ label: 'My role', text: ['I designed the gamification layer of the platform: the ranking system from its first concept (XP and leaderboard, early 2024) through ranking v2, the gamified learning trail redesign, story cards, coins/XP feedback moments, and trail ratings. I worked through the details most people skip: what happens when ranking is deactivated (a confirmation modal — caught in review with the team), how filters behave, how points feedback appears without interrupting the lesson.'] },
			{
				label: 'Key decisions',
				items: [
					{ title: 'Feedback at the moment of effort.', text: 'XP and coin toasts appear right when the action happens, not in a report later. Reward delayed is reward denied.' },
					{ title: 'Ranking with context.', text: 'A global leaderboard demotivates beginners. Filters let people compete inside their group, where winning feels possible.' },
					{ title: 'The trail as a game board.', text: 'The redesigned gamified trail shows progress as a path, not a percentage buried in a menu.' },
				],
			},
			{ label: 'The outcome', text: ['Gamification became a headline feature of the platform — it\'s what Toolzz itself promotes publicly ("points, badges and rankings") and what the iFood Decola case credits for engagement. It shipped, clients used it, and it stayed.'] },
		],
	},
	{
		slug: 'assessment',
		index: '03',
		name: 'Assessment',
		poster: ['Assess', 'ment'],
		title: 'Grading without friction:',
		hook: 'deliverables, forums and weighted averages.',
			demo: 'weights',
		shots: [SHOT.player],
		compare: {
			at: 'The problem',
			title: 'Grading, before and after',
			before: ['No proper way to submit work', 'Forums disconnected from grades', 'Rigid grade calculation', 'Painful grading'],
			after: ['A deliverables area', 'Forums with criteria and grades', 'Weighted average that shows the math', '"In correction" set by itself'],
			note: 'Each pain sounds small. Together they decide whether an institution renews.',
		},
		blocks: [
			{ label: 'The context', text: ['Serious training needs serious evaluation. Universities and corporate academies on Toolzz grade assignments, run forums with criteria, and calculate final grades with weighted questions. If grading is painful, teachers avoid it — and the platform loses the client.'] },
			{ label: 'The problem', text: ['Three pains kept coming back from clients: no proper way to submit and correct assignments, forum discussions disconnected from grades, and grade calculation too rigid for real exams. Each one sounds small. Together they decide whether an institution renews.'] },
			{ label: 'My role', text: ['I designed the assessment pieces end to end with the product team: the "deliverable" content type and the student\'s "my deliverables" area, forum with/without grade, evaluation criteria and feedback flows, corrected-deliverable states, the corrected-activities report, and the weighted average system.'] },
			{
				label: 'Key decisions',
				items: [
					{ title: '"In correction" status, automatically.', text: 'When a teacher starts correcting, they become the corrector and the status changes by itself. No dropdown, no forgotten state, no two teachers correcting the same work. Small decision, daily relief.' },
					{ title: 'Weighted average that explains itself.', text: 'Weights must sum to 10, the screen shows the math, validates decimals, recalculates grades, and labels things in plain words ("question weight"). Teachers trust what they can verify.' },
					{ title: 'Reports as a timeline.', text: 'The corrected-activities report became a log clients could audit, with versions reviewed with the client before building.' },
				],
			},
			{ label: 'The outcome', text: ['These features shipped and became part of how institutions run evaluation on the platform. They are not the glamorous part of the product. They are the part that makes a university stay.'] },
		],
	},
	{
		slug: 'university',
		index: '04',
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

export const MAIN_CASE: CaseStudy = {
	slug: 'toolzz',
	index: 'Main case',
	name: 'Toolzz, 2022–2025',
	poster: ['Toolzz'],
	shots: [SHOT.live, SHOT.player, SHOT.gamification],
	title: 'Three years. Three products.',
	hook: 'One learning platform.',
	compare: {
			at: 'The job',
			title: 'How work arrived, before and after',
			before: ['Demands on WhatsApp', 'Design', 'Developers build everything', 'Client sees it finished', 'Rework'],
			after: ['Structured form', 'Design', 'Client validates', 'Developers build', 'I review every screen'],
			note: 'I moved validation before development, and rework died at the source.',
		},
	blocks: [
		{
			label: 'The job',
			text: [
				'I joined Toolzz in March 2022 and stayed until July 2025. I maintained three products: the LMS, Toolzz Bots and Toolzz Chat. For about a year I was UX Lead, leading and reviewing the work of two designers.',
				"The platform I inherited was complex: important things lived in distant places, and code limits, bugs and old UX decisions constrained every new feature. I worked on a complete redesign and built a design system for the LMS. That redesign never launched — I won't sell it as a result. What launched, constantly, were the features in the cases above, and every one of them went live and delivered.",
			],
		},
		{
			label: 'What I actually changed at Toolzz',
			items: [
				{ title: 'The process.', text: 'Client validation before development, personal screen review after. Less rework, fewer surprises.' },
				{ title: 'The intake.', text: 'A form + automation that replaced WhatsApp chaos with structured demands.' },
				{ title: 'The announcement.', text: 'I ran the product news portal, telling clients what shipped and why it mattered to them.' },
				{ title: 'The bar.', text: "As UX Lead, reviewing two designers' work against one standard: would a courier on a phone, between deliveries, understand this in three seconds?" },
			],
		},
		{ label: 'In short', text: ["I was part of the design behind the platform Toolzz's clients use to train their people. That's the case."] },
	],
};
