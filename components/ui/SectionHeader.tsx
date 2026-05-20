import { cn } from '@/lib/utils';
import Chip from './Chip';
import AnimatedText from './AnimatedText';

interface SectionHeaderProps {
  chip: string;
  title: string;
  /** Portion of title to highlight with grad-text */
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  chip,
  title,
  highlight,
  subtitle,
  centered = false,
  className,
}: SectionHeaderProps) {
  const titleParts = highlight ? title.split(highlight) : [title];

  return (
    <div className={cn(centered && 'text-center', className)}>
      <div className={cn('mb-5', centered && 'flex justify-center')}>
        <Chip>{chip}</Chip>
      </div>

      <h2
        className={cn(
          'text-[clamp(36px,4.5vw,62px)] font-bold tracking-[-2px] leading-[1.05] mb-4',
          centered && 'max-w-3xl mx-auto'
        )}
      >
        {highlight && titleParts.length === 2 ? (
          <>
            {titleParts[0]}
            <span className="grad-text">{highlight}</span>
            {titleParts[1]}
          </>
        ) : (
          <AnimatedText text={title} />
        )}
      </h2>

      {subtitle && (
        <p
          className={cn(
            'font-inter text-[15px] leading-[1.82] text-muted',
            centered ? 'max-w-xl mx-auto' : 'max-w-[540px]'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
