'use client';

import { useRef, type ReactNode } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

/**
 * Four small looping illustrations, one per support finding.
 *
 * Each animation is written so that its resting style is the finished state: with reduced motion
 * (or before the card scrolls into view) the figure shows the "after" and nothing moves.
 */

const CSS = `
.fm { --fm-ease: cubic-bezier(.4,0,.2,1); }
.fm [class*="fm1-"], .fm [class*="fm2-"], .fm [class*="fm3-"], .fm [class*="fm4-"] { animation-play-state: paused; }
.fm[data-play="1"] [class*="fm1-"], .fm[data-play="1"] [class*="fm2-"], .fm[data-play="1"] [class*="fm3-"], .fm[data-play="1"] [class*="fm4-"] { animation-play-state: running; }
.fm[data-still="1"] * { animation: none !important; }

/* 1 · status column */
.fm1-new { animation: fm1-new 7s var(--fm-ease) infinite; transform-origin: left center; }
.fm1-ring { animation: fm1-ring 7s ease-out infinite; }
.fm1-old { animation: fm1-old 7s var(--fm-ease) infinite; }
@keyframes fm1-new { 0%,14% { opacity:0; transform: scale(.6); } 22%,88% { opacity:1; transform: scale(1); } 96%,100% { opacity:0; transform: scale(.6); } }
@keyframes fm1-ring { 0%,18% { opacity:0; transform: scale(1); } 24% { opacity:.9; } 44%,100% { opacity:0; transform: scale(2.4); } }
@keyframes fm1-old { 0%,10% { opacity:1; } 20%,88% { opacity:.25; } 96%,100% { opacity:1; } }

/* 2 · reopen */
.fm2-cur { animation: fm2-cur 8s var(--fm-ease) infinite; }
.fm2-menu { animation: fm2-menu 8s var(--fm-ease) infinite; transform-origin: top right; }
.fm2-ask { animation: fm2-ask 8s var(--fm-ease) infinite; transform-origin: top right; }
.fm2-done { animation: fm2-done 8s steps(1,end) infinite; }
.fm2-open { animation: fm2-open 8s steps(1,end) infinite; }
@keyframes fm2-cur { 0%,8% { opacity:0; transform: translate(40px,26px); } 16% { opacity:1; transform: translate(40px,26px); } 28% { transform: translate(0,0); opacity:1; } 40% { transform: translate(-6px,34px); } 54% { transform: translate(-6px,66px); } 66%,100% { opacity:0; transform: translate(-6px,66px); } }
@keyframes fm2-menu { 0%,28% { opacity:0; transform: scale(.9); } 34%,40% { opacity:1; transform: scale(1); } 44%,100% { opacity:0; } }
@keyframes fm2-ask { 0%,44% { opacity:0; transform: scale(.9); } 50%,58% { opacity:1; transform: scale(1); } 62%,100% { opacity:0; } }
@keyframes fm2-done { 0% { opacity:1; } 60% { opacity:0; } 96% { opacity:1; } }
@keyframes fm2-open { 0% { opacity:0; } 60% { opacity:1; } 96% { opacity:0; } }

/* 3 · banner and panel */
.fm3-panel { animation: fm3-panel 8s var(--fm-ease) infinite; }
.fm3-before { animation: fm3-before 8s steps(1,end) infinite; }
.fm3-after { animation: fm3-after 8s steps(1,end) infinite; }
.fm3-exit { animation: fm3-exit 8s ease-out infinite; }
@keyframes fm3-panel { 0%,32% { top: 0; } 44%,92% { top: 32px; } 100% { top: 0; } }
@keyframes fm3-before { 0% { opacity:1; } 40% { opacity:0; } 96% { opacity:1; } }
@keyframes fm3-after { 0% { opacity:0; } 40% { opacity:1; } 96% { opacity:0; } }
@keyframes fm3-exit { 0%,70% { box-shadow: 0 0 0 0 rgba(0,0,0,.55); } 82% { box-shadow: 0 0 0 9px rgba(0,0,0,0); } 100% { box-shadow: 0 0 0 0 rgba(0,0,0,0); } }

/* 4 · one button per type */
.fm4-chip { animation: fm4-chip 8s var(--fm-ease) infinite; }
.fm4-group { animation: fm4-group 8s var(--fm-ease) infinite; }
.fm4-bar { animation: fm4-bar 8s var(--fm-ease) infinite; transform-origin: left center; }
@keyframes fm4-chip { 0%,38% { opacity:1; transform: none; } 52%,92% { opacity:0; transform: scale(.4); } 100% { opacity:1; transform: none; } }
@keyframes fm4-group { 0%,46% { opacity:0; transform: translateY(8px); } 60%,92% { opacity:1; transform: none; } 100% { opacity:0; transform: translateY(8px); } }
@keyframes fm4-bar { 0%,10% { transform: scaleX(1); } 40%,92% { transform: scaleX(.68); } 100% { transform: scaleX(1); } }
`;

/** Panel that starts its loop only while on screen, and sits still for reduced motion. */
function Stage({ label, caption, children }: { label: string; caption: string; children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { margin: '-10% 0px' });
    const reduced = useReducedMotion();
    return (
        <figure className="fm mb-5" ref={ref} data-play={inView ? '1' : '0'} data-still={reduced ? '1' : '0'}>
            <style>{CSS}</style>
            <div
                role="img"
                aria-label={label}
                className="relative h-[230px] overflow-hidden rounded-xl border border-[var(--px-line)] bg-[var(--px-panel)] p-4 sm:p-5"
            >
                {children}
            </div>
            <figcaption className="mt-2 text-xs leading-relaxed text-[var(--px-dim)]">{caption}</figcaption>
        </figure>
    );
}

const bar = (w: string) => <span className="block h-2 rounded-full bg-white/15" style={{ width: w }} />;

function Pill({ children, accent, className = '' }: { children: ReactNode; accent?: boolean; className?: string }) {
    return (
        <span
            className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium sm:text-xs ${
                accent ? 'bg-[var(--px-accent)] text-white' : 'border border-white/15 text-neutral-300'
            } ${className}`}
        >
            {children}
        </span>
    );
}

/** 1 · The status moves from the student profile to the dashboard column. */
export function StatusColumnArt() {
    const rows: [string, string, string | null][] = [
        ['62%', 'Finished', null],
        ['48%', 'No show', null],
        ['70%', 'Finished', 'Off the trail'],
    ];
    return (
        <Stage
            label="A dashboard lesson list. Two rows show Finished and No show. On the third row a new blue Off the trail status appears in the same column."
            caption="Before: a mark inside each student's profile. Now: a status in the column the administrator already reads."
        >
            <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[var(--px-dim)]">
                    <span>Lesson</span>
                    <span>Status</span>
                </div>
                <div className="flex flex-col gap-3">
                    {rows.map(([w, status, extra], i) => (
                        <div key={i} className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                            <div className="flex flex-1 flex-col gap-1.5">
                                {bar(w)}
                                {bar('30%')}
                            </div>
                            <div className="relative flex items-center gap-2">
                                {extra ? (
                                    <>
                                        <Pill className="fm1-old">{status}</Pill>
                                        <span className="relative">
                                            <span className="fm1-ring absolute inset-0 rounded-full border border-[var(--px-accent)]" aria-hidden="true" />
                                            <Pill accent className="fm1-new">
                                                {extra}
                                            </Pill>
                                        </span>
                                    </>
                                ) : (
                                    <Pill>{status}</Pill>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                <p className="text-[10px] text-[var(--px-dim)]">Dashboard · today's lessons</p>
            </div>
        </Stage>
    );
}

/** 2 · Reopen from the history, with a confirmation. */
export function ReopenArt() {
    return (
        <Stage
            label="A lesson history row marked Completed. A cursor opens the row menu, picks Reopen, a confirmation appears, and the row becomes Scheduled again."
            caption="Reopen lives in the history, asks once, and the row reflects the new state right away."
        >
            <div className="flex h-full flex-col justify-between">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--px-dim)]">Student profile · History</p>
                <div className="relative flex items-center justify-between gap-3 rounded-lg border border-white/12 bg-black/50 px-3 py-3">
                    <div className="flex flex-1 flex-col gap-1.5">
                        {bar('55%')}
                        {bar('28%')}
                    </div>
                    <span className="relative grid place-items-center">
                        <Pill className="fm2-done absolute right-0">Completed</Pill>
                        <Pill accent className="fm2-open">
                            Scheduled
                        </Pill>
                    </span>
                    <span className="relative text-lg leading-none text-neutral-300" aria-hidden="true">
                        ⋮
                        <span className="fm2-cur absolute left-1 top-3 block h-3 w-3 rotate-[-20deg] border-l-[10px] border-t-[6px] border-b-[6px] border-l-white border-t-transparent border-b-transparent" />
                        <span className="fm2-menu absolute right-0 top-6 z-10 w-24 rounded-md border border-white/15 bg-[#111] p-1 text-[11px] text-neutral-200 shadow-lg">
                            <span className="block rounded px-2 py-1 text-neutral-400">Details</span>
                            <span className="block rounded bg-white/10 px-2 py-1 text-white">Reopen</span>
                        </span>
                        <span className="fm2-ask absolute right-0 top-6 z-20 w-36 rounded-md border border-white/20 bg-[#111] p-2 text-[11px] text-neutral-200 shadow-lg">
                            Reopen this lesson?
                            <span className="mt-2 flex gap-1.5">
                                <span className="rounded bg-white px-2 py-0.5 text-black">Reopen</span>
                                <span className="rounded border border-white/20 px-2 py-0.5">Cancel</span>
                            </span>
                        </span>
                    </span>
                </div>
                <p className="text-[10px] text-[var(--px-dim)]">Only for roles that can complete the action.</p>
            </div>
        </Stage>
    );
}

/** 3 · The banner no longer covers the panel it sits above. */
export function BannerPanelArt() {
    return (
        <Stage
            label="A screen with a yellow View as teacher banner on top. The side panel first slides under the banner, hiding its title and close button, then sits below the banner with both visible."
            caption="The panel starts below the banner, so its title and close button are never hidden."
        >
            <div className="absolute inset-0">
                <div className="relative z-20 flex h-8 items-center justify-between bg-[#f5c518] px-4 text-[11px] font-medium text-black">
                    <span>Viewing as teacher</span>
                    <span className="fm3-exit rounded bg-black px-2 py-0.5 text-[10px] text-white">Exit</span>
                </div>
                <div className="absolute left-4 top-12 flex w-[40%] flex-col gap-2">
                    {bar('90%')}
                    {bar('70%')}
                    {bar('80%')}
                </div>
                <div className="fm3-panel absolute right-3 z-10 h-[170px] w-[48%] rounded-lg border border-white/15 bg-[#111] p-3" style={{ top: 32 }}>
                    <div className="flex items-center justify-between text-[11px] text-white">
                        <span>Teacher manual</span>
                        <span className="text-neutral-400">✕</span>
                    </div>
                    <div className="mt-3 flex flex-col gap-2">
                        {bar('100%')}
                        {bar('85%')}
                        {bar('60%')}
                    </div>
                </div>
                <span className="fm3-before absolute bottom-2 left-4 text-[10px] uppercase tracking-[0.14em] text-red-300" style={{ opacity: 0 }}>
                    Before · title hidden
                </span>
                <span className="fm3-after absolute bottom-2 left-4 text-[10px] uppercase tracking-[0.14em] text-emerald-300">After · below the banner</span>
            </div>
        </Stage>
    );
}

/** 4 · Nine separate buttons become three, with progress inside each. */
export function GroupedButtonsArt() {
    const types = ['Quiz', 'Fill in', 'Matching'];
    return (
        <Stage
            label="Nine small exercise buttons collapse into three buttons, one per exercise type, each showing progress such as 1 of 3. Below, the share handed in within seven days is shown falling from 44 percent to 30 percent."
            caption="Proposal: one button per exercise type with progress inside. Hand-in within 7 days fell from 44% to 30% when exercises went from 3 to 9."
        >
            <div className="flex h-full flex-col justify-between gap-3">
                <div className="relative h-[84px]">
                    <div className="fm4-chip absolute inset-0 grid grid-cols-9 gap-1.5" aria-hidden="true">
                        {Array.from({ length: 9 }, (_, i) => (
                            <span key={i} className="grid h-9 place-items-center rounded-md border border-white/15 text-[10px] text-neutral-300">
                                {i + 1}
                            </span>
                        ))}
                    </div>
                    <div className="fm4-group absolute inset-0 grid grid-cols-3 gap-2">
                        {types.map((t) => (
                            <span key={t} className="flex h-12 flex-col justify-center rounded-lg bg-white px-3 text-black">
                                <span className="text-xs font-medium">{t}</span>
                                <span className="text-[10px] text-black/60">1 / 3</span>
                            </span>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-1.5 text-[10px] text-[var(--px-dim)]">
                    <span>Handed in within 7 days</span>
                    <span className="block h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <span className="fm4-bar block h-full w-[44%] rounded-full bg-[var(--px-accent)]" style={{ transform: 'scaleX(.68)' }} />
                    </span>
                    <span className="flex justify-between">
                        <span>44% before</span>
                        <span>30% after</span>
                    </span>
                </div>
            </div>
        </Stage>
    );
}
