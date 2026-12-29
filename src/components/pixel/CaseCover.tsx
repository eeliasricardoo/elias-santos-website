import type { StoryProject } from '@/components/landing/story-data';
import { ProjectWireframe } from '@/components/portfolio/ui';
import { CatalogCover } from '@/components/portfolio/streaming-platform/mocks';
import { CarouselCover, ChatAICover, EmailFlowCover, IlevarCover, RankingCover, SaileCover, SpatialHomeCardCover, StanleyCardCover, SupportQueueCover } from './case-covers';

/** Covers drawn for one case, keyed by project index. */
const CASE_COVERS: Record<string, () => React.ReactNode> = {
    '01': EmailFlowCover,
    '02': IlevarCover,
    '03': CatalogCover,
    '04': SupportQueueCover,
    '05': RankingCover,
    '06': ChatAICover,
    '07': CarouselCover,
    '08': SpatialHomeCardCover,
    '09': StanleyCardCover,
    '11': SaileCover,
};

/**
 * Card cover: the product fills the whole card, edge to edge. In order of
 * preference: a purpose-built cover, the bare screenshot, or the generic coded
 * wireframe.
 */
export function CaseCover({ project, accent, className = '' }: { project: StoryProject; accent: string; className?: string }) {
    const Cover = CASE_COVERS[project.index];
    return (
        <a href={project.link} className={`px-cover relative block aspect-[16/10] overflow-hidden rounded-xl bg-[#0a0a0b] ${className}`} tabIndex={-1} aria-hidden="true">
            <div className="px-cover__shot absolute inset-0 [container-type:inline-size]">
                {Cover ? (
                    <Cover />
                ) : project.cover ? (
                    <img src={project.cover} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
                ) : (
                    <ProjectWireframe title={project.title} accent={accent} />
                )}
            </div>
        </a>
    );
}
