import { Lock, Play } from 'lucide-react';

/*
 * Representative mocks for the streaming case. The client and the catalogue are
 * confidential, so nothing here is a screenshot: layouts follow the real product,
 * names, titles and numbers are placeholders.
 */

const POSTERS = ['#3b2f4a', '#5a2a2a', '#22404a', '#4a3a22', '#2a3552', '#4a2540', '#254a3a'];

function Poster({ i, className = '', locked = false }: { i: number; className?: string; locked?: boolean }) {
    const c = POSTERS[i % POSTERS.length];
    return (
        <div
            className={`relative shrink-0 overflow-hidden rounded-md ${className}`}
            style={{ background: `linear-gradient(160deg, ${c}, #121216 85%)` }}
        >
            <div className="absolute inset-x-2 bottom-2 space-y-1">
                <div className="h-1.5 w-3/4 rounded-sm bg-white/35" />
                <div className="h-1 w-1/2 rounded-sm bg-white/15" />
            </div>
            {locked && (
                <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-black/60 text-white/80">
                    <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
            )}
        </div>
    );
}

/**
 * Project-card cover in the shape of the product's public page: headline and
 * one action on the left, the catalogue in a window with the phone app over it.
 * Copy is placeholder. Fills its parent.
 */
export function CatalogCover() {
    return (
        <div
            className="absolute inset-0 flex flex-col text-white"
            style={{ background: 'linear-gradient(160deg, #5c121b 0%, #2a0c12 45%, #0d0d11 100%)' }}
        >
            <div className="flex shrink-0 items-center justify-between px-[5%] pt-[3.5%]">
                <span className="text-[10px] font-black tracking-[0.2em]">STREAM+</span>
                <div className="flex items-center gap-3 text-[8px] font-medium uppercase tracking-wider text-white/70">
                    <span>Catalogue</span>
                    <span>Plans</span>
                    <span className="rounded-full bg-white px-2 py-1 text-black">Subscribe</span>
                </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center gap-[4%] px-[5%] pb-[4%]">
                <div className="flex w-[40%] shrink-0 flex-col items-start gap-2.5">
                    <p className="font-pixel text-[clamp(15px,4.6cqw,32px)] font-bold leading-[1.08]">
                        Press play.
                        <br />
                        Keep watching.
                    </p>
                    <p className="text-[9px] leading-snug text-white/65">New episodes every week, on any screen.</p>
                    <span className="inline-flex items-center gap-1.5 rounded bg-white px-3 py-1.5 text-[9px] font-bold text-black">
                        <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" /> Start watching
                    </span>
                </div>

                <div className="relative h-[82%] min-w-0 flex-1">
                    <div className="absolute inset-y-0 left-0 right-[10%] flex flex-col overflow-hidden rounded-md border border-white/15 bg-[#0b0b0e] shadow-2xl">
                        <div className="flex shrink-0 items-center gap-1 border-b border-white/10 px-2 py-1.5">
                            <span className="h-1 w-1 rounded-full bg-white/25" />
                            <span className="h-1 w-1 rounded-full bg-white/25" />
                            <span className="h-1 w-1 rounded-full bg-white/25" />
                        </div>
                        <div className="m-[4%] flex min-h-0 flex-1 flex-col justify-end gap-1 rounded p-[5%]" style={{ background: 'linear-gradient(115deg, #4a1820, #12283a)' }}>
                            <div className="h-1.5 w-2/5 rounded-sm bg-white/90" />
                            <div className="h-1 w-1/2 rounded-sm bg-white/30" />
                        </div>
                        <div className="flex h-[32%] shrink-0 gap-[2.5%] px-[4%] pb-[4%]">
                            {[0, 1, 2, 3].map((n) => (
                                <Poster key={n} i={n} className="h-full flex-1" />
                            ))}
                        </div>
                    </div>

                    <div className="absolute -bottom-[6%] right-0 flex aspect-[9/17] h-[78%] flex-col gap-[4%] overflow-hidden rounded-lg border-2 border-white/25 bg-[#0b0b0e] p-[6%] shadow-2xl">
                        <Poster i={5} className="w-full flex-1" />
                        <div className="h-1 w-3/4 rounded-sm bg-white/80" />
                        <span className="grid place-items-center rounded-sm bg-white py-1 text-[7px] font-bold text-black">Watch</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
