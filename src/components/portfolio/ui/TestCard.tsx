'use client';

import type { ReactNode } from 'react';

interface TestCardProps {
  /** SVG path data (24×24, stroked) or a ready icon node. */
  icon: string | ReactNode;
  title: string;
  description: string;
  /** Optional illustration for the top of the card. Falls back to the icon on a lit tile. */
  visual?: ReactNode;
}

export function CaseIcon({ icon, className = 'h-5 w-5' }: { icon: string | ReactNode; className?: string }) {
  if (typeof icon !== 'string') return <>{icon}</>;
  return (
    <svg className={className} fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.75} d={icon} />
    </svg>
  );
}

export function TestCard({ icon, title, description, visual }: TestCardProps) {
  return (
    <div className='flex flex-col overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.025]'>
      <div className='px-case-visual grid h-44 place-items-center overflow-hidden border-b border-white/10 p-5'>
        {visual ?? (
          <div className='grid h-14 w-14 place-items-center rounded-[16px] border border-white/15 bg-white/[0.07] text-white shadow-[0_0_40px_rgba(255,255,255,0.14)]'>
            <CaseIcon icon={icon} className='h-6 w-6' />
          </div>
        )}
      </div>
      <div className='flex flex-col gap-2 p-5 sm:p-6'>
        <h3 className='text-lg leading-snug text-foreground'>{title}</h3>
        <p className='text-sm leading-relaxed text-muted-foreground'>{description}</p>
      </div>
    </div>
  );
}
