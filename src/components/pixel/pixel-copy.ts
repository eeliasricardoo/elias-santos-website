// Everything the home *says* lives here — mascot lines and posts. Edit freely; components render whatever they find.
import type { MascotMood } from './mascot-bus';

export const HERO_INTRO =
    'Turning complex problems into clear, intuitive, and human-centered product experiences.';

/** One line per case, said when the visitor hovers its card. Keyed by project index. */
export const CASE_LINES: Record<string, { mood: MascotMood; say: string }> = {
    '01': { mood: 'wink', say: 'Emails went from 80 minutes to 10–20.' },
    '02': { mood: 'smirk', say: 'My main case. Figma, code and support, same person.' },
    '03': { mood: 'idle2', say: 'Over 500 active users. I designed and built all of it.' },
    '04': { mood: 'surprised', say: 'A triage model that cut waiting by 22%.' },
    '05': { mood: 'smirk', say: 'Gamification — with research first, points second.' },
    '06': { mood: 'squint', say: 'Built to understand token streaming before a client needed it.' },
    '07': { mood: 'wink', say: 'Text in, carousel out. Like the ones further down.' },
    '08': { mood: 'surprised', say: 'No remotes, no phone. Your home becomes the interface.' },
    '09': { mood: 'smirk', say: '6:30 AM jobsite friction, solved with Stanley brand DNA.' },
    '10': { mood: 'wink', say: 'The orange that became a button. And how I took it back.' },
};

export interface PixelPost {
    id: string;
    title: string;
    subtitle: string;
    slides: number;
    /** Slide aspect ratio (width / height). */
    ratio: number;
}

// Slides live in public/pixel/posts/<id>/01.webp … NN.webp
export const PIXEL_POSTS: PixelPost[] = [
    {
        id: 'utopia',
        title: 'What if the future were beautiful?',
        subtitle: 'Technology that works in favour of life.',
        slides: 9,
        ratio: 1,
    },
    {
        id: 'ai-designers',
        title: "AI won't replace designers",
        subtitle: 'But it will expose the ones who only draw screens.',
        slides: 10,
        ratio: 720 / 1124,
    },
    {
        id: 'ai-research',
        title: 'AI-driven investigation',
        subtitle: "Start with a better question, not an answer.",
        slides: 9,
        ratio: 720 / 1130,
    },
    {
        id: 'heatmap',
        title: 'Pretty sites still lose people',
        subtitle: 'A heatmap story: where users click, scroll and quit.',
        slides: 8,
        ratio: 720 / 1126,
    },
];

export const ABOUT_FACTS: { label: string; value: string }[] = [
    { label: 'Role', value: 'Product Designer / UX Engineer' },
    { label: 'Based in', value: 'Brazil · Remote' },
    { label: 'Works with', value: 'LATAM · US · Europe' },
    { label: 'Languages', value: 'PT · EN · ES' },
    { label: 'Status', value: 'Open to senior roles' },
    { label: 'Availability', value: 'Full-time · Remote · USD contracts' },
];

/** About section: one sentence per line, with the key word set in a pill. */
export const ABOUT_LINES: { before?: string; pill: string; after?: string }[] = [
    { before: 'Senior Product Designer specialized in', pill: 'UX/UI Design' },
    { before: 'Building', pill: 'Design Systems', after: 'in Figma' },
    { before: 'Shipping', pill: 'High-fidelity', after: 'interfaces' },
    { before: 'Comfortable in', pill: 'Front-end', after: 'when the design needs it' },
    { before: 'Using', pill: 'AI', after: 'to prototype and move faster' },
];

export const ABOUT_CLOSING = 'Making complex products clear for the people who use them.';

/** Same process as the FAQ answer, split into the four things that decide the outcome. */
export const HOW_I_WORK: { title: string; text: string }[] = [
    { title: 'Start with the problem', text: 'Who has it, how often, and what it costs them, before any screen exists.' },
    { title: 'Build on components', text: 'High-fidelity Figma on a design system, so every screen is consistent and ready for developers.' },
    { title: 'Prototype the risky parts', text: 'Framer or React where a flow needs real behaviour, tested with real users when I can.' },
    { title: 'Measure after launch', text: 'Analytics and Clarity show what people do next. I agree on the metric before the work starts.' },
];

export const FAQ: { q: string; a: string }[] = [
    {
        q: 'What is your design process?',
        a: 'I start with the problem: who has it, how often, and what it costs them. Then flows and edge cases, then high-fidelity screens in Figma built on components. I prototype the risky parts, test them with real users when I can, and stay with the team until it ships.',
    },
    {
        q: 'What tools do you use?',
        a: 'Figma for flows, design systems and high-fidelity screens. Framer or code (React, Next.js) when a prototype needs real behaviour. Microsoft Clarity and analytics to see what people do after launch. AI tools for research synthesis and quick prototypes.',
    },
    {
        q: 'How do you measure the success of your work?',
        a: 'With numbers the business already tracks. At Serasa Experian, building a campaign email went from about 80 minutes to 10–20. After the support triage redesign, the average wait dropped 22%. When there is no metric yet, I agree on one before the work starts.',
    },
    {
        q: 'Are you available?',
        a: 'Yes. I am open to Senior Product Designer roles, full-time and remote, including USD contracts.',
    },
];
