'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowRight, BookOpen, Check, ChevronRight, Copy, Github, Linkedin } from 'lucide-react';
import { STORY_COMPANIES, STORY_IDENTITY, STORY_PROJECTS, PROJECT_ACCENTS, type StoryProject } from '@/components/landing/story-data';
import { CaseCover } from './CaseCover';
import { NewTab } from './PixelChrome';
import { ABOUT_LINES, ABOUT_CLOSING, FAQ, HERO_INTRO, HOW_I_WORK } from './pixel-copy';

const CALENDLY = 'https://calendly.com/eeliasricardoo';
/**
 * The cases shown on the home page: ilevar, its design system, then the two with hard numbers
 * or real users. Support Queue, Saile, Ranking, ChatAI, Carousel and the explorations live in /portfolio.
 */
/** Logos with filled shapes turn into solid white blocks when flattened, so they only lose their colour. */
const GREY_LOGOS = new Set(['Stanley Black & Decker', 'Solvedex', 'Superbid']);

const HOME_CASES = ['02', '10', '03', '01'];

/** Adds `.is-in` to every `.px-reveal` once it scrolls into view. */
function useReveal() {
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('is-in');
                        io.unobserve(e.target);
                    }
                }),
            { rootMargin: '200px 0px 200px 0px' },
        );
        document.querySelectorAll('.px-reveal').forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight + 200) {
                el.classList.add('is-in');
            } else {
                io.observe(el);
            }
        });
        return () => io.disconnect();
    }, []);
}

/**
 * Stacked cards: while the next card slides over one, that card shrinks a little and dims,
 * like a deck being dealt. Desktop only (the cards are sticky from md up).
 */
function useCardStack() {
    useEffect(() => {
        const media = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
        const cards = Array.from(document.querySelectorAll<HTMLElement>('.nx-stack > .nx-card'));
        let raf = 0;
        const update = () => {
            raf = 0;
            cards.forEach((card, i) => {
                const next = cards[i + 1];
                if (!media.matches || !next) {
                    card.style.transform = '';
                    card.style.filter = '';
                    return;
                }
                const top = card.getBoundingClientRect().top;
                const nextTop = next.getBoundingClientRect().top;
                const h = card.offsetHeight;
                // 0 when the next card is a full card-height below, 1 when it has reached this one.
                const p = Math.min(1, Math.max(0, 1 - (nextTop - top) / h));
                card.style.transform = `scale(${1 - p * 0.06})`;
                card.style.filter = `brightness(${1 - p * 0.45})`;
            });
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);
}

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const navLink = 'hidden sm:inline-block px-2 py-2 text-sm text-neutral-400 transition-colors hover:text-white';

function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-12">
                <a
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-2xl font-bold italic tracking-[-0.08em] text-white"
                    aria-label="Elias Ricardo — home"
                >
                    ER
                </a>
                <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main">
                    <button type="button" onClick={() => scrollTo('work')} className={navLink}>
                        Work
                    </button>
                    <button type="button" onClick={() => scrollTo('about')} className={navLink}>
                        About
                    </button>
                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={navLink}>
                        Resume
                        <NewTab />
                    </a>
                    <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="nx-btn nx-btn--solid nx-btn--sm ml-1 sm:ml-3">
                        Contact me
                        <NewTab />
                    </a>
                </nav>
            </div>
        </header>
    );
}

export function PixelHome() {
    const [copied, setCopied] = useState(false);
    useReveal();
    useCardStack();

    const copyEmail = () => {
        navigator.clipboard.writeText(STORY_IDENTITY.email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
    };

    const cases = HOME_CASES.map((index) => STORY_PROJECTS.find((p) => p.index === index)).filter((p): p is StoryProject => Boolean(p));

    return (
        <div className="px-root relative isolate min-h-screen overflow-x-clip">
            <div aria-hidden="true" className="nx-glow nx-glow--hero nx-glow--fixed" />
            <Header />

            <main id="main-content">
                {/* ——— Hero ——— */}
                <section id="top" className="flex min-h-[calc(100svh-61px)] flex-col items-center justify-center px-4 pb-16 pt-14 text-center sm:px-6">
                    <div className="nx-in relative mb-9 flex flex-col items-center">
                        <img
                            src="/optimized/profile-photo-1080w.webp"
                            alt="Elias Ricardo"
                            width={1080}
                            height={1080}
                            fetchPriority="high"
                            className="h-28 w-28 rounded-full bg-white object-cover sm:h-32 sm:w-32"
                        />
                        <span className="nx-tag -mt-4 relative">Elias Ricardo</span>
                    </div>

                    <h1 className="nx-in nx-fade-text text-[2.5rem] sm:text-6xl md:text-7xl" style={{ '--d': '80ms' } as CSSProperties}>
                        Human intention, <br className="hidden sm:block" />
                        amplified by AI.
                    </h1>

                    <p className="nx-in mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg" style={{ '--d': '160ms' } as CSSProperties}>
                        {HERO_INTRO}
                    </p>

                    <div className="nx-in mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row" style={{ '--d': '240ms' } as CSSProperties}>
                        <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="nx-btn nx-btn--solid w-full sm:w-auto">
                            Contact me
                            <NewTab />
                        </a>
                        <button type="button" onClick={() => scrollTo('work')} className="nx-btn nx-btn--ghost w-full sm:w-auto">
                            View projects
                        </button>
                    </div>
                </section>

                {/* ——— Companies ——— */}
                <section aria-label="Companies I've worked with" className="pb-16 sm:pb-24">
                    <p className="px-reveal px-4 text-center text-sm text-neutral-300 sm:text-base">Companies I've worked with:</p>
                    <div className="px-marquee-wrap mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)] sm:mt-10">
                        <ul className="px-marquee items-center">
                            {[...STORY_COMPANIES, ...STORY_COMPANIES].map((c, i) => (
                                <li key={`${c.name}-${i}`} className="mx-7 flex h-10 w-36 shrink-0 items-center justify-center sm:mx-12 sm:h-12 sm:w-40" aria-hidden={i >= STORY_COMPANIES.length}>
                                    <img
                                        src={c.logo}
                                        alt={i < STORY_COMPANIES.length ? c.name : ''}
                                        loading="lazy"
                                        className={`${GREY_LOGOS.has(c.name) ? 'nx-logo--grey' : 'nx-logo'} max-h-full max-w-full object-contain`}
                                        style={{
                                            transform: c.name === 'Serasa Experian' ? 'scale(1.7)' : c.scale ? `scale(${c.scale})` : undefined,
                                        }}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* ——— Work ——— */}
                <section id="work" className="scroll-mt-20 pb-24 sm:pb-32">
                    <div className="nx-stack mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:gap-16 md:px-12">
                        {cases.map((p, i) => (
                            <CaseCard key={p.index} project={p} accent={PROJECT_ACCENTS[i % PROJECT_ACCENTS.length]} index={i} />
                        ))}
                    </div>

                    <div className="mt-14 flex justify-center px-4 sm:mt-20">
                        <a href="/portfolio" className="nx-btn nx-btn--ghost w-full sm:w-auto">
                            See all {STORY_PROJECTS.length} case studies <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                    </div>
                </section>

                {/* ——— About ——— */}
                <section id="about" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-32">
                    <h2 className="sr-only">About</h2>
                    <ul className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center text-lg text-[#ececec] sm:gap-6 sm:text-[1.6rem]">
                        {ABOUT_LINES.map((line, i) => (
                            <li key={line.pill} className="px-reveal flex flex-wrap items-center justify-center gap-x-3 gap-y-2" style={{ transitionDelay: `${i * 70}ms` }}>
                                {line.before && <span className={i === 0 ? 'font-bold text-white' : undefined}>{line.before}</span>}
                                <span className="nx-pill">{line.pill}</span>
                                {line.after && <span>{line.after}</span>}
                            </li>
                        ))}
                    </ul>
                    <p className="px-reveal mx-auto mt-20 max-w-5xl text-center text-2xl font-bold leading-snug tracking-tight text-white sm:mt-28 sm:text-[1.85rem]">
                        {ABOUT_CLOSING}
                    </p>
                </section>

                {/* ——— Skills + FAQ ——— */}
                <section className="relative isolate overflow-hidden px-4 pb-24 pt-10 sm:px-6 sm:pb-32">
                    <div className="nx-rings" aria-hidden="true" />
                    <div className="mx-auto max-w-5xl">
                        <h2 className="px-reveal text-3xl text-neutral-100 sm:text-4xl">How I work</h2>
                        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
                            {HOW_I_WORK.map((step, i) => (
                                <li key={step.title} className="px-reveal rounded-2xl border border-white/12 bg-black/60 p-6 sm:p-7" style={{ transitionDelay: `${i * 70}ms` }}>
                                    <span className="text-sm tabular-nums text-neutral-400">0{i + 1}</span>
                                    <h3 className="mt-3 text-xl text-white sm:text-2xl">{step.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-neutral-300 sm:text-base">{step.text}</p>
                                </li>
                            ))}
                        </ol>

                        <h2 className="px-reveal mt-28 text-3xl text-neutral-100 sm:mt-40 sm:text-4xl">FAQ</h2>
                        <div className="mt-8">
                            {FAQ.map((f, i) => (
                                <details key={f.q} className="nx-faq px-reveal group border-b border-white/15" open={i === 0}>
                                    <summary className="flex items-center justify-between gap-6 py-6 text-xl text-neutral-100 sm:py-7 sm:text-2xl">
                                        {f.q}
                                        <ChevronRight className="nx-chev h-6 w-6 shrink-0 text-neutral-400" aria-hidden="true" />
                                    </summary>
                                    <p className="nx-answer max-w-4xl pb-7 text-base leading-relaxed text-neutral-300 sm:text-lg">{f.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ——— Contact ——— */}
                <ContactSection onCopy={copyEmail} copied={copied} />
            </main>

            <footer className="border-t border-white/10 py-8 text-sm text-neutral-400">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 md:px-12">
                    <span>© {new Date().getFullYear()} Elias Ricardo</span>
                    <span>Built with Astro + React</span>
                </div>
            </footer>
        </div>
    );
}

function CaseCard({ project, accent, index }: { project: StoryProject; accent: string; index: number }) {
    const flip = index % 2 === 1;
    return (
        <article
            className={`nx-card px-work group grid grid-cols-1 items-center gap-8 p-5 sm:p-8 md:grid-cols-2 md:gap-12 md:p-12 ${flip ? 'nx-card--flip' : ''}`}
            style={{ '--i': index } as CSSProperties}
        >
            <CaseCover project={project} accent={accent} className={flip ? 'md:order-2' : ''} />

            <div className="relative flex flex-col items-start gap-4">
                {project.period && <p className="text-xs uppercase tracking-[0.14em] text-neutral-400">{project.period}</p>}
                <h3 className="text-2xl text-white sm:text-3xl md:text-[2.15rem]">{project.title}</h3>
                {project.metric && (
                    <p className="border-l-2 border-white/40 pl-4 text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl">{project.metric}</p>
                )}
                <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">{project.description}</p>
                <a href={project.link} className="nx-btn nx-btn--solid nx-btn--sm mt-4 md:mt-8">
                    Read case <span className="sr-only">: {project.title}</span>
                </a>
            </div>
        </article>
    );
}

function ContactSection({ onCopy, copied }: { onCopy: () => void; copied: boolean }) {
    return (
        <section id="contact" className="scroll-mt-20 border-t border-white/10 px-4 py-24 text-center sm:px-6 sm:py-32">
            <div className="px-reveal mx-auto flex max-w-2xl flex-col items-center gap-6">
                <h2 className="nx-fade-text text-5xl sm:text-6xl md:text-7xl">Let's talk.</h2>
                <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">
                    I'm open to Senior Product Designer roles: full-time, remote, and open to USD contracts.
                </p>

                <div className="mt-3 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                    <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="nx-btn nx-btn--solid w-full sm:w-auto">
                        Schedule a call
                        <NewTab />
                    </a>
                    <button type="button" onClick={onCopy} className="nx-btn nx-btn--ghost w-full sm:w-auto">
                        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                        {copied ? 'Copied' : STORY_IDENTITY.email}
                    </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-400">
                    <a href={STORY_IDENTITY.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white">
                        <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                        <NewTab />
                    </a>
                    <a href={STORY_IDENTITY.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white">
                        <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                        <NewTab />
                    </a>
                    <a href={STORY_IDENTITY.medium} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white">
                        <BookOpen className="h-4 w-4" aria-hidden="true" /> Medium
                        <NewTab />
                    </a>
                </div>
            </div>
        </section>
    );
}
