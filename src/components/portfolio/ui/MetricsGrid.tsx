'use client';

import { motion } from 'framer-motion';

export interface MetricItem {
    value: string;
    label: string;
    className?: string;
}

interface MetricsGridProps {
    metrics: MetricItem[];
}

/** Column count follows the number of metrics, so a row of three never leaves an empty cell. */
const COLS: Record<number, string> = {
    1: 'md:grid-cols-1',
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
};

export function MetricsGrid({ metrics }: MetricsGridProps) {
    const cols = COLS[metrics.length] ?? 'md:grid-cols-4';
    return (
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${cols} gap-px overflow-hidden rounded-[20px] border border-white/10 bg-white/10 mt-12`}>
            {metrics.map((metric, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex flex-col gap-3 bg-[#060606] p-6 sm:p-7"
                >
                    <div
                        className={`text-3xl md:text-4xl font-bold leading-[1.05] text-balance ${metric.className || ''}`}
                        style={{ color: 'var(--brand, hsl(var(--foreground)))' }}
                    >
                        {metric.value}
                    </div>
                    <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        {metric.label}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
