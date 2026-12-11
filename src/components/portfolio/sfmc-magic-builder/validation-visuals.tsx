import type { ReactNode } from 'react';
import { ArrowRight, Check, Equal, X } from 'lucide-react';

/**
 * Small illustrations for the Validation chapter. They show the shape of each
 * check (what goes in, what must come out) rather than screenshots, and carry
 * no numbers: nothing here is a measurement.
 */

const MONO = 'font-mono text-[10px] leading-none tracking-tight';

function Ok() {
    return (
        <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white text-black">
            <Check className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden="true" />
        </span>
    );
}

function Bad() {
    return (
        <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#f87171] text-black">
            <X className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden="true" />
        </span>
    );
}

function Chip({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'bad' | 'hi' }) {
    const tones = {
        default: 'border-white/12 bg-white/[0.05] text-neutral-300',
        bad: 'border-[#f87171]/40 bg-[#f87171]/10 text-[#fca5a5]',
        hi: 'border-white/30 bg-white/[0.1] text-white',
    };
    return <span className={`${MONO} inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-1.5 ${tones[tone]}`}>{children}</span>;
}

/** A pane of "code": grey bars with one or two lit ones, so two panes can be compared at a glance. */
function CodePane({ label }: { label: string }) {
    const bars = [78, 54, 90, 40, 66];
    return (
        <div className="flex w-full flex-col gap-2 rounded-lg border border-white/12 bg-black/70 p-2.5">
            <span className={`${MONO} uppercase tracking-widest text-neutral-500`}>{label}</span>
            <div className="flex flex-col gap-1.5">
                {bars.map((w, i) => (
                    <span key={i} className={`h-1.5 rounded-full ${i === 2 ? 'bg-white/70' : 'bg-white/20'}`} style={{ width: `${w}%` }} />
                ))}
            </div>
        </div>
    );
}

/** Emails already shipped by hand, run through the tool: both outputs must be the same. */
export function ReplayVisual() {
    return (
        <div className="flex w-full max-w-[280px] flex-col items-center gap-3" aria-hidden="true">
            <div className="flex w-full items-center gap-2">
                <CodePane label="By hand" />
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white">
                    <Equal className="h-3 w-3" strokeWidth={2.5} />
                </span>
                <CodePane label="Tool" />
            </div>
            <Chip tone="hi">
                <Ok /> same HTML
            </Chip>
        </div>
    );
}

/** Each local image src resolves to its SFMC content URL from the log. */
export function ImageSwapVisual() {
    const rows = ['hero.png', 'card-01.jpg', 'footer.gif'];
    return (
        <div className="flex w-full max-w-[280px] flex-col gap-2" aria-hidden="true">
            {rows.map((file) => (
                <div key={file} className="flex items-center gap-2">
                    <span className="h-6 w-6 shrink-0 rounded-md border border-white/15 bg-gradient-to-br from-white/25 to-white/5" />
                    <span className={`${MONO} w-[68px] shrink-0 truncate text-neutral-400`}>{file}</span>
                    <ArrowRight className="h-3 w-3 shrink-0 text-neutral-500" />
                    <span className={`${MONO} min-w-0 flex-1 truncate rounded-md border border-white/12 bg-white/[0.05] px-2 py-1.5 text-neutral-200`}>
                        image.s11.sfmc-content…
                    </span>
                    <Ok />
                </div>
            ))}
        </div>
    );
}

/** Seeded bad links get flagged; the AMPScript block survives the build. */
export function LinkCheckVisual() {
    return (
        <div className="flex w-full max-w-[280px] flex-col gap-2" aria-hidden="true">
            <div className="flex items-center justify-between gap-2 rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-2">
                <span className={`${MONO} truncate text-neutral-200`}>https://…/offer</span>
                <Ok />
            </div>
            <div className="flex items-center justify-between gap-2 rounded-md border border-[#f87171]/40 bg-[#f87171]/10 px-2.5 py-2">
                <span className={`${MONO} truncate text-[#fca5a5]`}>htp:/…/terms</span>
                <span className="flex items-center gap-1.5">
                    <span className={`${MONO} uppercase tracking-widest text-[#fca5a5]`}>flagged</span>
                    <Bad />
                </span>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-2">
                <span className={`${MONO} truncate text-neutral-200`}>%%=v(@firstName)=%%</span>
                <span className="flex items-center gap-1.5">
                    <span className={`${MONO} uppercase tracking-widest text-neutral-400`}>intact</span>
                    <Ok />
                </span>
            </div>
        </div>
    );
}

/** Three log formats in, one parser out. */
export function FormatsVisual() {
    return (
        <div className="flex w-full items-center justify-center gap-3" aria-hidden="true">
            <div className="flex flex-col gap-1.5">
                <Chip>Nome: x, URL: …</Chip>
                <Chip>filename → URL</Chip>
                <Chip>{'{ "file": "…" }'}</Chip>
            </div>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
            <Chip tone="hi">
                <Ok /> one parser
            </Chip>
        </div>
    );
}

/** Different casing and path prefixes normalise to the same filename. */
export function NormalizeVisual() {
    return (
        <div className="flex w-full items-center justify-center gap-3" aria-hidden="true">
            <div className="flex flex-col gap-1.5">
                <Chip>Hero_Banner.PNG</Chip>
                <Chip>img/hero_banner.png</Chip>
            </div>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
            <Chip tone="hi">
                <Ok /> match
            </Chip>
        </div>
    );
}

/** The processed-output panel: every step reports back instead of running silently. */
export function OutputPanelVisual() {
    const rows = ['Images re-linked', 'AMPScript injected', 'Links analysed'];
    return (
        <div className="w-full max-w-[250px] overflow-hidden rounded-lg border border-white/12 bg-black/70" aria-hidden="true">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-2.5 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                <span className={`${MONO} ml-1 uppercase tracking-widest text-neutral-500`}>Processed output</span>
            </div>
            <div className="flex flex-col gap-2 p-2.5">
                {rows.map((row) => (
                    <div key={row} className="flex items-center justify-between gap-2">
                        <span className={`${MONO} text-neutral-200`}>{row}</span>
                        <Ok />
                    </div>
                ))}
            </div>
        </div>
    );
}
