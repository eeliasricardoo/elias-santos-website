'use client';

import type { ReactNode } from 'react';
import { CaseIcon } from './TestCard';

interface AdjustmentCardProps {
  /** SVG path data (24×24, stroked) or a ready icon node. */
  icon: string | ReactNode;
  title: string;
  description: string;
  /** Optional illustration shown beside the text on wide screens. */
  visual?: ReactNode;
}

export function AdjustmentCard({ icon, title, description, visual }: AdjustmentCardProps) {
  return (
    <div className='flex flex-col gap-5 rounded-[20px] border border-white/10 bg-white/[0.025] p-5 sm:p-6 md:flex-row md:items-center md:gap-8'>
      <div className='flex min-w-0 flex-1 items-start gap-4'>
        <div className='mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.07] text-white'>
          <CaseIcon icon={icon} className='h-[18px] w-[18px]' />
        </div>
        <div className='flex min-w-0 flex-col gap-1.5'>
          <h3 className='text-lg leading-snug text-foreground'>{title}</h3>
          <p className='text-[15px] leading-relaxed text-muted-foreground'>{description}</p>
        </div>
      </div>
      {visual && <div className='px-case-visual grid shrink-0 place-items-center overflow-hidden rounded-[14px] border border-white/10 p-4 md:w-[300px]'>{visual}</div>}
    </div>
  );
}
