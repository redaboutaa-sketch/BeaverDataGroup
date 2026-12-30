import { cn } from '@/lib/utils';

/** Faceted beaver head: ears are data nodes, facets are assembled beams, incisors are the two pillars. */
export function Mark({ white, className }: { white?: boolean; className?: string }) {
  const main = white ? '#f4f7fa' : '#071526';
  const blue = white ? '#6f93ff' : '#245bff';
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <circle cx="9" cy="7" r="4.5" fill={main} />
      <circle cx="39" cy="7" r="4.5" fill={main} />
      <path d="M14.2 9.5h19.6L24 21.2z" fill={blue} />
      <path d="M11.4 11.2 22.5 24.4 13.6 35 4 23.4z" fill={main} />
      <path d="M36.6 11.2 25.5 24.4 34.4 35 44 23.4z" fill={main} />
      <path d="M24 26.4 31.8 35.6H16.2z" fill={main} opacity=".72" />
      <path d="M17.6 38h5.6v8.4l-5.6-2z" fill={blue} />
      <path d="M30.4 38h-5.6v8.4l5.6-2z" fill={blue} />
    </svg>
  );
}

export function Logo({ white, className }: { white?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <Mark white={white} className="size-9 shrink-0" />
      <span className={cn('font-display text-[1.08rem] font-bold leading-[1.05] tracking-[-0.02em]', white ? 'text-mist' : 'text-navy')}>
        Beaver<br /><span className="font-medium">Data Group</span>
      </span>
    </span>
  );
}
