'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { CaseIcon } from './TestCard';

interface InfoCardProps {
  title: string;
  description: string;
  /** SVG path data (24×24, stroked) or a ready icon node. */
  icon?: string | ReactNode;
  className?: string;
  animationDelay?: number;
  variant?: 'default' | 'highlighted';
}

export function InfoCard({
  title,
  description,
  icon,
  className = '',
  animationDelay = 0,
  variant = 'default',
}: InfoCardProps) {
  const variantClasses =
    variant === 'highlighted'
      ? 'rounded-[20px] border border-white/25 bg-white/[0.05] p-5 sm:p-6'
      : 'rounded-[20px] border border-white/10 bg-white/[0.025] p-5 sm:p-6';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: animationDelay }}
      className={`${variantClasses} ${className}`}
    >
      {icon && (
        <div className='mb-4 grid h-10 w-10 place-items-center rounded-[12px] border border-white/15 bg-white/[0.07] text-white'>
          <CaseIcon icon={icon} className='h-5 w-5' />
        </div>
      )}
      <div className='mb-2 text-base font-semibold leading-snug text-foreground'>
        {title}
      </div>
      <div className='text-sm leading-relaxed text-muted-foreground'>{description}</div>
    </motion.div>
  );
}
