import { cn } from '@/lib/utils';

interface ChipProps {
  children: React.ReactNode;
  className?: string;
}

export default function Chip({ children, className }: ChipProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 px-4 py-1.5 rounded-full',
        'bg-neon/[0.06] border border-neon/[0.18]',
        'text-[10px] font-bold tracking-[2.5px] uppercase text-neon',
        className
      )}
    >
      <span
        className="w-[5px] h-[5px] rounded-full bg-neon animate-pulse-dot flex-shrink-0"
      />
      {children}
    </div>
  );
}
