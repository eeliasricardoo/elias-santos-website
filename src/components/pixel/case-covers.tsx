import type { ReactNode } from 'react';
import { ArrowRight, Brain, Check, Image as ImageIcon, Info, Paperclip, Send, Trophy, Video, X } from 'lucide-react';

/**
 * One purpose-built cover per case. Each shows a single piece of the product, large enough to read
 * on a card, instead of a whole screen shrunk into a window. Interfaces are redrawn from the real
 * screens with sample data. Every size is in `cqw`, so a cover is the same picture at any width.
 */

const shadow = '0 3cqw 6cqw -1.5cqw rgba(0,0,0,.45)';

function Stage({ background, color = '#fff', children }: { background: string; color?: string; children: ReactNode }) {
    return (
        <div className="absolute inset-0 overflow-hidden text-left" style={{ background, color }}>
            {children}
        </div>
    );
}

function Pitch({ name, children, className = 'left-[6cqw] top-[6cqw] w-[36cqw]' }: { name: string; children: ReactNode; className?: string }) {
    return (
        <div className={`absolute ${className}`}>
            <p className="text-[2.2cqw] font-semibold leading-none opacity-75">{name}</p>
            <p className="font-pixel mt-[2.6cqw] text-[5.4cqw] font-bold leading-[1.06] tracking-[-0.02em]">{children}</p>
        </div>
    );
}

/** ilevar: the whole loop. AI drafts the lesson, a person teaches it live, the student practises. */
export function IlevarCover() {
    const steps = [
        { type: 'Reading', name: 'At the Airport', min: 15, bg: '#dcebf9', fg: '#0b4f8a' },
        { type: 'Vocabulary', name: 'Check-in essentials', min: 10, bg: '#dff3e5', fg: '#14633a' },
        { type: 'Quiz', name: 'Airport quiz', min: 15, bg: '#fdeccb', fg: '#7a4a00' },
    ];
    return (
        <Stage background="#00264a">
            <Pitch name="ilevar" className="left-[6cqw] top-[6cqw] w-[36cqw]">
                AI plans it. <span className="block text-[#ffbf0f]">A person<br />teaches it.</span>
            </Pitch>

            <div className="absolute right-[6cqw] top-[6cqw] h-[42cqw] w-[50cqw] overflow-hidden rounded-[2cqw]" style={{ boxShadow: shadow }}>
                <img src="/portfolios/ilevar/cover-teacher.webp" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <span className="absolute left-[2cqw] top-[2cqw] flex items-center gap-[.9cqw] rounded-full bg-white px-[1.6cqw] py-[.8cqw] text-[1.9cqw] font-semibold text-[#00264a]">
                    <span className="h-[1.2cqw] w-[1.2cqw] rounded-full bg-[#d92d3a]" /> Live class
                </span>
                <img src="/portfolios/ilevar/cover-student.webp" alt="" loading="lazy" decoding="async" className="absolute right-[2cqw] top-[2cqw] h-[12cqw] w-[12cqw] rounded-[1.4cqw] border-[.4cqw] border-white object-cover" />
            </div>

            <div className="absolute bottom-[5cqw] left-[6cqw] w-[46cqw] rounded-[1.8cqw] bg-white p-[2.2cqw] text-[#0c1a2b]" style={{ boxShadow: shadow }}>
                <div className="flex items-center justify-between">
                    <span className="text-[2.7cqw] font-bold">Travel &amp; Airports</span>
                    <span className="rounded-full bg-[#dcebf9] px-[1.4cqw] py-[.5cqw] text-[1.7cqw] font-semibold text-[#0b4f8a]">B1 · 40 min</span>
                </div>
                <div className="mt-[1.2cqw] flex flex-col">
                    {steps.map((s) => (
                        <div key={s.type} className="flex items-center gap-[1.6cqw] border-t border-[#e6ebf1] py-[1.1cqw] text-[2.1cqw] last:pb-0">
                            <span className="w-[11.5cqw] rounded-[.7cqw] py-[.5cqw] text-center text-[1.7cqw] font-semibold" style={{ background: s.bg, color: s.fg }}>{s.type}</span>
                            <span className="font-medium">{s.name}</span>
                            <span className="ml-auto text-[1.8cqw] text-[#566476]">{s.min} min</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-[5cqw] right-[3cqw] flex w-[35cqw] items-center gap-[2cqw] rounded-[1.8cqw] bg-[#ffbf0f] p-[2.2cqw] text-[#1c1500]" style={{ boxShadow: shadow }}>
                <Trophy className="h-[5cqw] w-[5cqw] shrink-0" strokeWidth={2} />
                <div>
                    <p className="text-[2.7cqw] font-bold leading-tight">Homework done!</p>
                    <p className="mt-[.5cqw] text-[2cqw] font-medium leading-tight">9/10 correct · 6 streak</p>
                </div>
            </div>
        </Stage>
    );
}

/** EmailFlow Pro: raw HTML goes in, the processed email comes out. */
export function EmailFlowCover() {
    const code = [
        ['<table', ' width="600">'],
        ['  <img', ' src="banner.gif">'],
        ['  <h1>', 'Hi %%=v(@name)=%%'],
        ['  <a', ' href="cta_link">'],
        ['  <img', ' src="footer.png">'],
        ['</table>', ''],
    ];
    return (
        <Stage background="#dcd9fb" color="#1b1650">
            <Pitch name="EmailFlow Pro" className="left-[6cqw] top-[6cqw] w-[44cqw]">Campaign emails in <span className="whitespace-nowrap">10–20 min,</span> not 80.</Pitch>

            <div className="absolute bottom-[5cqw] left-[6cqw] w-[44cqw] rounded-[1.6cqw] bg-[#17133d] p-[2.2cqw] text-white" style={{ boxShadow: shadow }}>
                <p className="text-[1.9cqw] font-semibold">HTML Editor</p>
                <div className="mt-[1.2cqw] font-mono text-[1.9cqw] leading-[1.55]">
                    {code.map(([tag, rest], i) => (
                        <p key={i} className="whitespace-pre">
                            <span className="text-[#a79cff]">{tag}</span>
                            <span className="text-white/75">{rest}</span>
                        </p>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-[5cqw] right-[6cqw] w-[38cqw] rounded-[1.6cqw] bg-white p-[2cqw]" style={{ boxShadow: shadow }}>
                <div className="flex items-center justify-between text-[1.9cqw] font-semibold">
                    <span>Processed email</span>
                    <span className="flex items-center gap-[.6cqw] rounded-full bg-[#dff5e6] px-[1.3cqw] py-[.5cqw] text-[1.6cqw] text-[#14633a]">
                        <Check className="h-[1.7cqw] w-[1.7cqw]" strokeWidth={3} /> Ready
                    </span>
                </div>
                <div className="mt-[1.8cqw] overflow-hidden rounded-[1cqw] border border-[#e5e3f2]">
                    <div className="relative h-[9cqw] overflow-hidden bg-[#4a3fe0]">
                        <span className="absolute -right-[3cqw] -top-[4cqw] h-[17cqw] w-[17cqw] rounded-full bg-[#ff8a5c]" />
                        <span className="absolute -bottom-[7cqw] right-[8cqw] h-[13cqw] w-[13cqw] rounded-full bg-[#ffc94d]" />
                    </div>
                    <div className="p-[2cqw]">
                        <p className="text-[3cqw] font-bold leading-tight">Hi Marina,</p>
                        <p className="mt-[1cqw] text-[1.9cqw] leading-snug text-[#5d5984]">Your monthly summary is ready. Take a look at what changed.</p>
                        <span className="mt-[1.8cqw] inline-block rounded-[.7cqw] bg-[#4a3fe0] px-[2cqw] py-[1.1cqw] text-[1.8cqw] font-semibold text-white">See my summary</span>
                    </div>
                </div>
                <div className="mt-[1.6cqw] flex flex-col gap-[.7cqw] text-[1.8cqw] text-[#3d386b]">
                    {['Image URLs replaced', 'AMPScript added', 'Links analysed'].map((t) => (
                        <span key={t} className="flex items-center gap-[1cqw]">
                            <Check className="h-[1.9cqw] w-[1.9cqw] text-[#1d8a50]" strokeWidth={3} /> {t}
                        </span>
                    ))}
                </div>
            </div>
        </Stage>
    );
}

/** Support Queue: the assignment pop-up, with the rule it follows drawn behind it. */
export function SupportQueueCover() {
    const queue = [
        { who: 'RS', wait: '12 min', bg: '#ffd9a8' },
        { who: 'LM', wait: '9 min', bg: '#bfe3ff' },
        { who: 'PA', wait: '6 min', bg: '#e2d3ff' },
        { who: 'JC', wait: '2 min', bg: '#ffd0d8' },
    ];
    return (
        <Stage background="#0d4a45">
            <Pitch name="Support Queue" className="left-[6cqw] top-[6cqw] w-[40cqw]">The longest wait goes first.</Pitch>

            <div className="absolute right-[6cqw] top-[6cqw] flex w-[40cqw] flex-col gap-[1.5cqw]">
                {queue.map((q, i) => (
                    <div
                        key={q.who}
                        className={`flex items-center gap-[2cqw] rounded-[1.6cqw] px-[2.2cqw] py-[1.9cqw] ${i === 0 ? 'bg-white text-[#0b2f2c]' : 'bg-white/10 text-white'}`}
                        style={{ opacity: 1 - i * 0.17, boxShadow: i === 0 ? shadow : undefined }}
                    >
                        <span className="flex h-[5.6cqw] w-[5.6cqw] items-center justify-center rounded-full text-[2cqw] font-bold text-[#0b2f2c]" style={{ background: q.bg }}>{q.who}</span>
                        <span className="text-[2.2cqw] opacity-75">Waiting</span>
                        <span className="ml-auto text-[3.2cqw] font-bold tabular-nums">{q.wait}</span>
                    </div>
                ))}
            </div>

            <div className="absolute bottom-[6cqw] left-[6cqw] w-[50cqw] rounded-[1.8cqw] border border-white/10 bg-[#17191c]" style={{ boxShadow: shadow }}>
                <div className="flex items-center gap-[1.2cqw] border-b border-white/10 px-[2.8cqw] py-[2cqw] text-[2.4cqw] font-semibold">
                    Take a conversation <Info className="h-[2.1cqw] w-[2.1cqw] opacity-60" />
                    <X className="ml-auto h-[2.4cqw] w-[2.4cqw] opacity-60" />
                </div>
                <div className="p-[2.8cqw]">
                    <div className="flex items-center justify-between text-[2.3cqw] text-white/75">
                        Customers waiting in the queue
                        <span className="rounded-[.8cqw] bg-white/10 px-[1.6cqw] py-[.6cqw] text-[3cqw] font-bold text-white">8</span>
                    </div>
                    <div className="mt-[2cqw] rounded-[1cqw] bg-[#1b74f8] py-[1.8cqw] text-center text-[2.5cqw] font-semibold">Answer</div>
                </div>
            </div>
        </Stage>
    );
}

/** Ranking Engine: the top of the leaderboard, at a size you can read. */
export function RankingCover() {
    const rows = [
        { n: 1, name: 'Ana Beatriz', xp: '2,770', medal: '#f5bd55', av: '#ffd9a8' },
        { n: 2, name: 'Lucas Prado', xp: '2,615', medal: '#cfd2d6', av: '#bfe3ff' },
        { n: 3, name: 'Júlia Reis', xp: '2,480', medal: '#f0957c', av: '#e2d3ff' },
        { n: 4, name: 'Caio Nunes', xp: '2,310', medal: '', av: '#c9efd6' },
        { n: 5, name: 'Sofia Lima', xp: '2,195', medal: '', av: '#ffd0d8' },
    ];
    return (
        <Stage background="#f7a823" color="#2c1a00">
            <Pitch name="Ranking Engine" className="left-[6cqw] top-[6cqw] w-[35cqw]">A leaderboard that keeps everyone playing.</Pitch>
            <div className="absolute left-[45cqw] top-[6cqw] w-[60cqw] rounded-[2cqw] bg-white text-[#15171a]" style={{ boxShadow: '0 3cqw 6cqw -2cqw rgba(90,50,0,.55)' }}>
                <div className="flex items-center gap-[2cqw] px-[3cqw] pb-[2cqw] pt-[2.6cqw]">
                    <span className="text-[2.8cqw] font-bold">Leaderboard</span>
                    <span className="flex rounded-[.9cqw] bg-[#f1f2f4] p-[.4cqw] text-[1.8cqw] text-[#6a6f76]">
                        <span className="rounded-[.7cqw] bg-white px-[1.3cqw] py-[.6cqw] font-semibold text-[#15171a]">Total</span>
                        <span className="px-[1.3cqw] py-[.6cqw]">Week</span>
                        <span className="px-[1.3cqw] py-[.6cqw]">Month</span>
                    </span>
                </div>
                {rows.map((r) => (
                    <div key={r.n} className="flex items-center gap-[2cqw] border-t border-[#eceef0] px-[3cqw] py-[1.7cqw]">
                        <span className="relative flex h-[5cqw] w-[5cqw] shrink-0 items-center justify-center text-[2.6cqw] font-bold">
                            {r.medal && (
                                <>
                                    <span className="absolute inset-[.5cqw] rounded-[.9cqw]" style={{ background: r.medal }} />
                                    <span className="absolute inset-[.5cqw] rotate-45 rounded-[.9cqw]" style={{ background: r.medal }} />
                                </>
                            )}
                            <span className="relative">{r.n}</span>
                        </span>
                        <span className="flex h-[5.4cqw] w-[5.4cqw] shrink-0 items-center justify-center rounded-full text-[1.9cqw] font-bold" style={{ background: r.av }}>
                            {r.name.split(' ').map((w) => w[0]).join('')}
                        </span>
                        <span className="w-[17cqw] text-[2.5cqw] font-medium">{r.name}</span>
                        <span className="text-[2.6cqw] font-bold tabular-nums">{r.xp} XP</span>
                    </div>
                ))}
            </div>
        </Stage>
    );
}

/** ChatAI: images the sandbox generated, above its real composer. */
export function ChatAICover() {
    const chip = 'flex items-center gap-[.9cqw] rounded-full border px-[1.6cqw] py-[1cqw] text-[1.9cqw] font-semibold';
    const shots = [
        { src: 'cover-butterfly', pos: 'left-[41cqw] top-[9cqw] w-[22cqw] -rotate-6' },
        { src: 'cover-car', pos: 'right-[4cqw] top-[8cqw] w-[22cqw] rotate-6' },
        { src: 'cover-dog', pos: 'left-[54cqw] top-[6cqw] w-[28cqw]' },
    ];
    return (
        <Stage background="#4b23b8">
            <Pitch name="ChatAI Ecosystem" className="left-[6cqw] top-[6cqw] w-[33cqw]">Text, images and models in one chat.</Pitch>
            {shots.map((s) => (
                <img key={s.src} src={`/portfolios/ventus/${s.src}.webp`} alt="" loading="lazy" decoding="async" className={`absolute aspect-square rounded-[1.8cqw] object-cover ${s.pos}`} style={{ boxShadow: shadow }} />
            ))}
            <div className="absolute inset-x-[6cqw] bottom-[6cqw] rounded-[2cqw] border border-white/10 bg-[#0b0b0d] p-[2.6cqw]" style={{ boxShadow: shadow }}>
                <p className="text-[2.6cqw]">
                    Dog running<span className="ml-[.4cqw] inline-block h-[2.8cqw] w-[.3cqw] translate-y-[.5cqw] bg-white" />
                </p>
                <div className="mt-[3cqw] flex items-center gap-[1.2cqw]">
                    <span className="flex h-[4.6cqw] w-[4.6cqw] items-center justify-center rounded-full bg-white/10"><Paperclip className="h-[2.1cqw] w-[2.1cqw]" /></span>
                    <span className={`${chip} border-[#2c63a8] bg-[#10233d] text-[#7cb8ff]`}><Brain className="h-[2.1cqw] w-[2.1cqw]" /> Llama 3.1 8B</span>
                    <span className={`${chip} border-[#6b37a0] bg-[#26123b] text-[#cf9bff]`}><ImageIcon className="h-[2.1cqw] w-[2.1cqw]" /> Image</span>
                    <span className={`${chip} border-[#8a4a14] bg-[#2c1705] text-[#ffa65c]`}><Video className="h-[2.1cqw] w-[2.1cqw]" /> Video</span>
                    <span className="ml-auto flex items-center gap-[1cqw] rounded-full bg-white px-[2.2cqw] py-[1.2cqw] text-[2cqw] font-semibold text-black"><Send className="h-[2cqw] w-[2cqw]" /> Send</span>
                </div>
            </div>
        </Stage>
    );
}

/** Carousel AI Generator: the output itself, one deck running off the edge. */
export function CarouselCover() {
    const slides = [
        { bg: '#141216', fg: '#fff', tag: 'Digital marketing', title: 'The 5 pillars of online success', body: 'Build a solid presence and turn visitors into loyal customers.' },
        { bg: '#2447f0', fg: '#fff', tag: 'Pillar 1', title: 'Content strategy', body: 'Create content that speaks to your audience.' },
        { bg: '#fff3e4', fg: '#33101f', tag: 'Pillar 2', title: 'SEO and search', body: 'Help people find you when they look.' },
    ];
    return (
        <Stage background="#ff8fb4" color="#33101f">
            <Pitch name="Carousel AI Generator" className="left-[6cqw] top-[6cqw] w-[80cqw]">From a paragraph to a carousel.</Pitch>
            <div className="absolute left-[6cqw] top-[21cqw] flex gap-[2.4cqw]">
                {slides.map((s, i) => (
                    <div key={s.tag} className="flex h-[43cqw] w-[34cqw] shrink-0 flex-col rounded-[1.8cqw] p-[3cqw]" style={{ background: s.bg, color: s.fg, boxShadow: '0 2.4cqw 5cqw -2cqw rgba(80,0,35,.6)' }}>
                        <p className="text-[1.9cqw] font-medium opacity-75">{s.tag}</p>
                        <p className="font-pixel mt-[1.6cqw] text-[4.4cqw] font-bold leading-[1.06]">{s.title}</p>
                        <p className="mt-[1.8cqw] text-[2.1cqw] leading-snug opacity-80">{s.body}</p>
                        <div className="mt-auto flex items-center gap-[1.2cqw] pb-[1cqw]">
                            <img src="/optimized/profile-photo-640w.webp" alt="" loading="lazy" decoding="async" className="h-[4.4cqw] w-[4.4cqw] rounded-full object-cover" />
                            <span className="text-[1.8cqw] font-semibold">Elias Ricardo</span>
                            {i === 0 && <ArrowRight className="ml-auto h-[3cqw] w-[3cqw]" />}
                        </div>
                    </div>
                ))}
            </div>
        </Stage>
    );
}

/** Saile: the Match screen with a reference loaded, not the empty first step. */
export function SaileCover() {
    return (
        <Stage background="#d9d5cb" color="#161513">
            <Pitch name="Saile" className="left-[6cqw] top-[6cqw] w-[88cqw]">One knob to match your reference.</Pitch>
            <img src="/portfolios/saile/match-cover.webp" alt="" loading="lazy" decoding="async" className="absolute left-[6cqw] top-[20cqw] w-[104cqw] max-w-none rounded-[1.8cqw]" style={{ boxShadow: '0 3cqw 6cqw -1cqw rgba(40,34,20,.6)' }} />
        </Stage>
    );
}

/** Spatial Home: the room is the interface, so the room is the cover. */
export function SpatialHomeCardCover() {
    return (
        <Stage background="#1a100a">
            <img src="/portfolios/spatial-home/volume-adjusted.webp" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[40%_50%]" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(12,7,4,.88) 0%, rgba(12,7,4,.6) 32%, transparent 58%)' }} />
            <Pitch name="Spatial Home" className="left-[6cqw] top-[6cqw] w-[34cqw]">Your home becomes the interface.</Pitch>
        </Stage>
    );
}

/** Stanley Black & Decker: the start of the day and the tool check, as phones. */
export function StanleyCardCover() {
    const phones = [
        { n: 4, pos: 'left-[72cqw] top-[14cqw]' },
        { n: 1, pos: 'left-[43cqw] top-[6cqw]' },
    ];
    return (
        <Stage background="#ffd20a" color="#141204">
            <Pitch name="Stanley Black & Decker" className="left-[6cqw] top-[6cqw] w-[36cqw]">Jobsite tools, ready before work begins.</Pitch>
            {phones.map((p) => (
                <div key={p.n} className={`absolute w-[26cqw] overflow-hidden rounded-[3cqw] border-[.8cqw] border-black bg-[#111] ${p.pos}`} style={{ boxShadow: '0 3cqw 5cqw -1.5cqw rgba(70,55,0,.6)' }}>
                    <img src={`/portfolios/stanley-black-decker/prototype-screen-${p.n}.webp`} alt="" loading="lazy" decoding="async" className="block w-full" />
                </div>
            ))}
        </Stage>
    );
}
