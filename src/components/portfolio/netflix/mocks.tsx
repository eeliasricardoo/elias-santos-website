import { ArrowRight, EyeOff, Film, LayoutDashboard, Lock, Pause, Play, Plus, Receipt, Search, Tag, Users, Volume2 } from 'lucide-react';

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

function AppChrome({ label, children, dark = true }: { label: string; children: React.ReactNode; dark?: boolean }) {
    return (
        <div className={`overflow-hidden rounded-xl border ${dark ? 'border-white/10 bg-[#0b0b0e] text-white' : 'border-[var(--px-line)] bg-white text-[#111827]'}`}>
            <div className={`flex items-center gap-1.5 border-b px-3 py-2 ${dark ? 'border-white/10' : 'border-[var(--px-line)] bg-[var(--px-bg-2)]'}`} aria-hidden="true">
                <span className={`h-2 w-2 rounded-full ${dark ? 'bg-white/20' : 'bg-[var(--px-line)]'}`} />
                <span className={`h-2 w-2 rounded-full ${dark ? 'bg-white/20' : 'bg-[var(--px-line)]'}`} />
                <span className={`h-2 w-2 rounded-full ${dark ? 'bg-white/20' : 'bg-[var(--px-line)]'}`} />
                <span className={`ml-2 font-mono text-[10px] uppercase tracking-widest ${dark ? 'text-white/40' : 'text-[var(--px-dim)]'}`}>{label}</span>
            </div>
            {children}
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

/** Placeholder titles. None of them is in the real catalogue. */
const TITLES = ['High Tide', 'Northwind', 'Line Nine', 'Vertex', 'Salt', 'Lighthouse', 'Clear Autumn'];
const ART: [string, string][] = [
    ['#7a1d2b', '#1a0b10'],
    ['#1f4f5c', '#0a1418'],
    ['#6b4a1c', '#160f08'],
    ['#2c3a78', '#0b0d1a'],
    ['#5c2358', '#140a14'],
    ['#22543d', '#09140f'],
    ['#7a3b1d', '#170d08'],
];

/** Abstract artwork: one flat shape over a two-tone ground, different for each title. */
function Art({ i }: { i: number }) {
    const [a, b] = ART[i % ART.length];
    const id = `art-${i}`;
    const light = 'rgba(255,255,255,0.16)';
    const shapes = [
        <circle key="s" cx="70" cy="34" r="30" fill={light} />,
        <g key="s" fill={light}>
            <rect x="0" y="52" width="100" height="5" />
            <rect x="0" y="64" width="100" height="9" />
            <rect x="0" y="82" width="100" height="14" />
        </g>,
        <path key="s" d="M-10 100 L55 20 L120 100 Z" fill={light} />,
        <g key="s" fill={light}>
            <circle cx="38" cy="44" r="24" />
            <circle cx="66" cy="44" r="24" />
        </g>,
        <path key="s" d="M0 30 L100 -10 L100 30 L0 70 Z" fill={light} />,
        <rect key="s" x="22" y="14" width="56" height="66" rx="28" fill={light} />,
        <path key="s" d="M50 10 A40 40 0 0 1 50 90 Z" fill={light} />,
    ];
    return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor={a} />
                    <stop offset="1" stopColor={b} />
                </linearGradient>
            </defs>
            <rect width="100" height="100" fill={`url(#${id})`} />
            {shapes[i % shapes.length]}
        </svg>
    );
}

function TitleCard({ i, className = '', locked = false, progress }: { i: number; className?: string; locked?: boolean; progress?: number }) {
    return (
        <div className={`relative shrink-0 overflow-hidden rounded-[10px] ${className}`}>
            <Art i={i} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <p className="absolute inset-x-2.5 bottom-2.5 text-[11px] font-semibold leading-tight text-white">{TITLES[i % TITLES.length]}</p>
            {progress !== undefined && (
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
                    <div className="h-full bg-white" style={{ width: `${progress}%` }} />
                </div>
            )}
            {locked && (
                <>
                    <div className="absolute inset-0 bg-black/45" />
                    <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-black/70 text-white">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                    </span>
                </>
            )}
        </div>
    );
}

/** Catalogue: billboard with the white primary action, a Top 10 row and a regular row. */
export function CatalogMock() {
    return (
        <AppChrome label="streaming.app / catalogue">
            <div role="img" aria-label="Mock of the catalogue: a large featured title with a white Watch button, a Top 10 row with large rank numbers, and a row of titles where one is in progress and one is locked behind a higher plan.">
                <div className="relative overflow-hidden">
                    <Art i={0} />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b0b0e] to-transparent" />

                    <div className="relative flex items-center justify-between px-5 py-4 sm:px-8">
                        <span className="text-sm font-black tracking-[0.2em] text-white">STREAM+</span>
                        <div className="flex items-center gap-5 text-xs text-white/70">
                            <span className="font-medium text-white">Home</span>
                            <span>Series</span>
                            <span>My list</span>
                            <Search className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15 text-[11px] font-semibold text-white">M</span>
                        </div>
                    </div>

                    <div className="relative flex flex-col items-start gap-3 px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-20">
                        <span className="rounded-full border border-white/30 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/85">New this week</span>
                        <p className="text-4xl font-bold leading-none tracking-tight text-white sm:text-6xl">High Tide</p>
                        <p className="max-w-sm text-sm leading-relaxed text-white/70">A new episode every Friday. Placeholder synopsis for the featured title of the week.</p>
                        <div className="mt-2 flex items-center gap-2.5">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black">
                                <Play className="h-4 w-4 fill-current" aria-hidden="true" /> Watch
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2.5 text-sm font-medium text-white backdrop-blur">
                                <Plus className="h-4 w-4" aria-hidden="true" /> My list
                            </span>
                        </div>
                    </div>
                </div>

                <div className="space-y-6 px-5 pb-6 pt-1 sm:px-8">
                    <div>
                        <p className="mb-3 text-sm font-semibold text-white">Top 10 this week</p>
                        <div className="flex gap-5 overflow-hidden">
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                                <div key={n} className="flex h-36 shrink-0 items-end">
                                    <span
                                        className="-mr-2 text-[7rem] font-black leading-[0.78] tracking-tighter text-transparent"
                                        style={{ WebkitTextStroke: '2px rgba(255,255,255,0.55)' }}
                                    >
                                        {n}
                                    </span>
                                    <TitleCard i={n} className="h-36 w-24" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p className="mb-3 text-sm font-semibold text-white">Continue watching</p>
                        <div className="flex gap-3 overflow-hidden">
                            {[3, 5, 2, 6, 4, 1].map((n, k) => (
                                <TitleCard key={n} i={n} className="h-28 w-48" locked={k === 3} progress={k === 0 ? 64 : k === 1 ? 28 : undefined} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AppChrome>
    );
}

const PLAY_STATES: { title: string; tone: string; body: React.ReactNode }[] = [
    {
        title: 'Plan covers the title',
        tone: 'Plays',
        body: (
            <div className="relative h-full">
                <Art i={1} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
                <p className="absolute left-3 top-3 text-[11px] font-semibold text-white">Northwind · Episode 3</p>
                <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-white backdrop-blur">
                    <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 text-white">
                    <div className="h-[3px] flex-1 rounded-full bg-white/25">
                        <div className="h-full w-2/5 rounded-full bg-white" />
                    </div>
                    <Volume2 className="h-3 w-3" aria-hidden="true" />
                </div>
            </div>
        ),
    },
    {
        title: 'Title sits in another plan',
        tone: 'Paywall',
        body: (
            <div className="relative h-full">
                <Art i={4} />
                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-semibold text-white">This title is part of another plan</p>
                    <span className="rounded-full bg-[#e5484d] px-4 py-1.5 text-[11px] font-semibold text-white">See plans</span>
                </div>
            </div>
        ),
    },
    {
        title: 'Plan has expired',
        tone: 'Renew',
        body: (
            <div className="flex h-full flex-col items-center justify-center gap-1.5 bg-[#101014] p-3 text-center">
                <p className="text-sm font-semibold text-white">Your plan ended</p>
                <p className="text-[11px] text-white/55">Renew to keep watching where you stopped.</p>
                <span className="mt-1.5 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold text-black">Renew</span>
            </div>
        ),
    },
];

/** The three answers a viewer can get when they press play. */
export function PlayStatesMock() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PLAY_STATES.map((s) => (
                <figure key={s.title} className="flex flex-col gap-2">
                    <div className="relative aspect-video overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0b0e]">{s.body}</div>
                    <figcaption className="text-sm text-[var(--px-muted)]">
                        <span className="font-pixel-label mr-2 text-[10px] text-[var(--px-dim)]">{s.tone}</span>
                        {s.title}
                    </figcaption>
                </figure>
            ))}
        </div>
    );
}

const NAV = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Film, label: 'Titles' },
    { icon: Tag, label: 'Tags' },
    { icon: Users, label: 'Users' },
    { icon: Receipt, label: 'Charges' },
];

const PLANS = [
    ['Weekly', 62],
    ['Monthly', 30],
    ['Add-on plans', 18],
] as const;

/** A value the client keeps private: the shape of a number, not a number. */
function Hidden({ w = 'w-14' }: { w?: string }) {
    return <span className={`block h-6 rounded-md bg-[#e8e8ed] ${w}`} />;
}

/** Trend line with no axis and no values. */
function Spark({ d, color = '#c7c7cc', fill = false }: { d: string; color?: string; fill?: boolean }) {
    return (
        <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
            {fill && <path d={`${d} L100 32 L0 32 Z`} fill={color} opacity="0.12" />}
            <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
    );
}

const SMALL_KPIS: [string, string, string][] = [
    ['Total users', 'w-16', 'M0 24 L18 22 L34 18 L52 19 L70 12 L86 10 L100 6'],
    ['Pending cancellations', 'w-8', 'M0 14 L18 18 L34 12 L52 20 L70 16 L86 22 L100 18'],
    ['New users, 7 days', 'w-10', 'M0 22 L18 16 L34 20 L52 10 L70 14 L86 8 L100 12'],
    ['Titles in catalogue', 'w-12', 'M0 20 L18 20 L34 16 L52 16 L70 12 L86 12 L100 8'],
];

/** Payment events as a strip: processed, retried once, failed and recorded. */
const EVENTS = 'ppppppppprpppppppppppfpppppppppppppprppp'.split('');
const EVENT_TONE: Record<string, string> = { p: 'bg-[#0071e3]', r: 'bg-[#0071e3]/35', f: 'bg-[#ff3b30]' };

const ROWS: [string, string, string, string, string][] = [
    ['M', 'w-28', 'Monthly', 'Active', '#34c759'],
    ['R', 'w-20', 'Weekly', 'Active', '#34c759'],
    ['A', 'w-24', 'Weekly', 'Cancels at period end', '#ff9f0a'],
    ['J', 'w-32', 'Add-on', 'Refunded', '#ff3b30'],
];

/** Admin dashboard: the same five areas as the real panel. Values are withheld. */
export function AdminMock() {
    return (
        <AppChrome label="streaming.app / admin" dark={false}>
            <div
                className="grid grid-cols-1 bg-[#f5f5f7] sm:grid-cols-[12rem_1fr]"
                role="img"
                aria-label="Mock of the admin panel: a sidebar with Dashboard, Titles, Tags, Users and Charges; active subscriptions at over 500 with a trend line; four more metrics with their values hidden; a strip showing payment events processed, retried and failed; a bar chart of active plans; and a list of recent subscribers with plan and status."
            >
                <div className="hidden border-r border-black/[0.06] bg-white/70 p-4 sm:block">
                    <p className="mb-4 px-2 text-sm font-semibold tracking-tight text-[#1d1d1f]">Admin</p>
                    <ul className="space-y-0.5">
                        {NAV.map(({ icon: Icon, label, active }) => (
                            <li
                                key={label}
                                className={`flex items-center gap-2.5 rounded-[9px] px-2.5 py-2 text-[13px] ${active ? 'bg-[#0071e3] font-medium text-white' : 'text-[#424245]'}`}
                            >
                                <Icon className="h-4 w-4" aria-hidden="true" /> {label}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-3 p-4 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xl font-semibold tracking-tight text-[#1d1d1f]">Dashboard</p>
                        <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1.5 rounded-full bg-black/[0.05] px-3 py-1.5 text-[11px] text-[#6e6e73]">
                                <EyeOff className="h-3 w-3" aria-hidden="true" /> Values hidden
                            </span>
                            <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] text-[#6e6e73] shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                                <Search className="h-3 w-3" aria-hidden="true" /> Search users
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                        <div className="col-span-2 row-span-2 flex flex-col justify-between overflow-hidden rounded-[16px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                            <div className="p-5">
                                <p className="text-[13px] text-[#6e6e73]">Active subscriptions</p>
                                <p className="mt-1 text-5xl font-semibold tracking-tight text-[#1d1d1f] sm:text-6xl">500+</p>
                            </div>
                            <div className="h-24">
                                <Spark d="M0 28 L10 26 L20 27 L30 22 L40 23 L50 17 L60 18 L70 12 L80 13 L90 7 L100 4" color="#0071e3" fill />
                            </div>
                        </div>
                        {SMALL_KPIS.map(([label, w, d]) => (
                            <div key={label} className="flex flex-col gap-3 rounded-[16px] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                                <p className="text-[12px] leading-snug text-[#6e6e73]">{label}</p>
                                <Hidden w={w} />
                                <div className="h-6">
                                    <Spark d={d} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1.4fr_1fr]">
                        <div className="rounded-[16px] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                            <div className="flex items-center justify-between">
                                <p className="text-[13px] font-semibold text-[#1d1d1f]">Payment events, 30 days</p>
                                <div className="flex items-center gap-3 text-[11px] text-[#6e6e73]">
                                    <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-[#0071e3]" /> Processed</span>
                                    <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-[#0071e3]/35" /> Retried</span>
                                    <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-[#ff3b30]" /> Failed</span>
                                </div>
                            </div>
                            <div className="mt-4 flex h-12 items-stretch gap-[3px]">
                                {EVENTS.map((e, i) => (
                                    <span key={i} className={`flex-1 rounded-[3px] ${EVENT_TONE[e]}`} />
                                ))}
                            </div>
                        </div>
                        <div className="rounded-[16px] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                            <p className="text-[13px] font-semibold text-[#1d1d1f]">Active plans</p>
                            <div className="mt-4 space-y-3">
                                {PLANS.map(([label, pct], i) => (
                                    <div key={label} className="flex items-center gap-3">
                                        <span className="w-24 shrink-0 text-[12px] text-[#424245]">{label}</span>
                                        <div className="h-2 flex-1 rounded-full bg-[#f0f0f3]">
                                            <div className="h-full rounded-full bg-[#0071e3]" style={{ width: `${pct}%`, opacity: 1 - i * 0.28 }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                        <p className="px-5 pb-2 pt-4 text-[13px] font-semibold text-[#1d1d1f]">Recent subscribers</p>
                        {ROWS.map(([initial, w, plan, status, dot]) => (
                            <div key={initial} className="flex items-center gap-3 border-t border-black/[0.06] px-5 py-2.5">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e8e8ed] text-[11px] font-semibold text-[#424245]">{initial}</span>
                                <span className={`h-2.5 rounded-full bg-[#e8e8ed] ${w}`} />
                                <span className="ml-auto hidden rounded-full bg-black/[0.05] px-2.5 py-1 text-[11px] text-[#424245] sm:block">{plan}</span>
                                <span className="flex w-44 shrink-0 items-center gap-1.5 text-[12px] text-[#424245]">
                                    <i className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: dot }} /> {status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppChrome>
    );
}

type Lane = 'viewer' | 'system';
const FLOW: { label: string; lane: Lane }[] = [
    { label: 'Lands on the public page', lane: 'viewer' },
    { label: 'Picks a plan', lane: 'viewer' },
    { label: 'Pays at the external checkout', lane: 'viewer' },
    { label: 'Payment event arrives and access is activated', lane: 'system' },
    { label: 'Signs in with a phone number', lane: 'viewer' },
    { label: 'Browses the catalogue', lane: 'viewer' },
    { label: 'Presses play', lane: 'viewer' },
    { label: 'Plan is checked and a signed link is issued', lane: 'system' },
];

/** From first visit to first play, marking the two steps the viewer never sees. */
export function SubscriptionFlow() {
    return (
        <figure className="flex flex-col gap-3">
            <ol
                className="grid grid-cols-2 gap-3 md:grid-cols-4"
                aria-label="Flow from first visit to first play. Viewer steps: lands on the public page, picks a plan, pays at the external checkout, signs in with a phone number, browses the catalogue, presses play. System steps: the payment event activates access; the plan is checked and a signed video link is issued."
            >
                {FLOW.map((s, i) => {
                    const system = s.lane === 'system';
                    return (
                        <li
                            key={s.label}
                            className={`relative flex min-h-[6.5rem] flex-col gap-2 rounded-lg border p-3 ${
                                system ? 'border-[var(--px-ink)] bg-[var(--px-ink)] text-[var(--px-bg)]' : 'border-[var(--px-line)] bg-[var(--px-panel)]'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className={`font-pixel-label text-[9px] ${system ? 'text-black/60' : 'text-[var(--px-dim)]'}`}>
                                    {String(i + 1).padStart(2, '0')} · {system ? 'System' : 'Viewer'}
                                </span>
                                {i < FLOW.length - 1 && <ArrowRight className={`h-3.5 w-3.5 ${system ? 'text-black/50' : 'text-[var(--px-dim)]'}`} aria-hidden="true" />}
                            </div>
                            <p className={`text-sm font-medium leading-snug ${system ? 'text-black' : 'text-[var(--px-ink)]'}`}>{s.label}</p>
                        </li>
                    );
                })}
            </ol>
            <figcaption className="text-sm leading-relaxed text-[var(--px-dim)]">
                First visit to first play. The two highlighted steps happen without a screen, which is exactly why they needed designing.
            </figcaption>
        </figure>
    );
}
