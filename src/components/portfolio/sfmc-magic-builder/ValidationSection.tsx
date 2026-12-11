'use client';

import {
    CaseStudySection,
    TestCard,
    AdjustmentCard,
} from '@/components/portfolio/ui';
import { Image as ImageIcon, Inbox, Link2, Wrench } from 'lucide-react';
import { FormatsVisual, ImageSwapVisual, LinkCheckVisual, NormalizeVisual, OutputPanelVisual, ReplayVisual } from './validation-visuals';

const tests = [
    {
        icon: <Inbox className="h-6 w-6" aria-hidden="true" />,
        visual: <ReplayVisual />,
        title: 'Real campaign replay',
        description:
            'I ran emails I had already shipped by hand through the tool and diffed the output. The assembled HTML had to match the version that already went to production.',
    },
    {
        icon: <ImageIcon className="h-6 w-6" aria-hidden="true" />,
        visual: <ImageSwapVisual />,
        title: 'Image-swap accuracy',
        description:
            'Every image src in the HTML had to resolve to the correct SFMC content URL from the log — no leftovers, no wrong matches, even with dozens of assets.',
    },
    {
        icon: <Link2 className="h-6 w-6" aria-hidden="true" />,
        visual: <LinkCheckVisual />,
        title: 'Link & AMPScript integrity',
        description:
            'I seeded emails with bad links and edge-case AMPScript to confirm the analyzer caught them and the injection survived without breaking the build.',
    },
];

const FIX_ICON = <Wrench className="h-[18px] w-[18px]" aria-hidden="true" />;

const fixes = [
    {
        visual: <FormatsVisual />,
        title: 'The image log came in inconsistent formats',
        description:
            'Different exports gave me "Nome: x, URL: …", plain "filename → URL", and JSON. Rather than force one format on my colleagues, I made the parser accept all three.',
    },
    {
        visual: <NormalizeVisual />,
        title: "Filenames in the HTML didn't always match the log",
        description:
            'Casing and path prefixes broke naïve matching, so images silently stayed un-swapped. I normalized filenames before matching so a near-match still resolves.',
    },
    {
        visual: <OutputPanelVisual />,
        title: '"Did it actually work?" anxiety',
        description:
            "A silent transform isn't trustworthy when millions of sends are on the line. Surfacing the link analysis and a clear processed-output panel turned that doubt into a visible check.",
    },
];

export function ValidationSection() {
    return (
        <CaseStudySection eyebrow="Validation" index={7} title="What I tested — and what broke">
            <p>
                A tool my team would trust with millions of sends can&apos;t be validated by &quot;it looks fine.&quot; The bar was strict:
                <strong className="text-foreground"> the assembled email had to match the version we already produced by hand</strong> — same
                images, same personalization, same links. So I tested it against real campaigns, not happy-path samples.
            </p>

            <div className="grid gap-4 md:grid-cols-3">
                {tests.map((t) => (
                    <TestCard key={t.title} icon={t.icon} visual={t.visual} title={t.title} description={t.description} />
                ))}
            </div>

            <p className="text-foreground font-semibold">
                Testing against real data surfaced three failures that shaped the final product:
            </p>

            <div className="flex flex-col gap-4">
                {fixes.map((f) => (
                    <AdjustmentCard key={f.title} icon={FIX_ICON} visual={f.visual} title={f.title} description={f.description} />
                ))}
            </div>

            <p>
                None of these showed up in the original prototype. They only appeared under real logs and real campaigns — which is
                exactly why shipping a working tool to my own team and stress-testing it beat polishing a mockup.
            </p>
        </CaseStudySection>
    );
}
