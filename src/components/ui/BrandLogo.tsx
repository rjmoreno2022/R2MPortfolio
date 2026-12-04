import Image from 'next/image';
import { cn } from '@/lib/utils';

type BrandLogoSize = 'sm' | 'md' | 'lg';

interface BrandLogoProps {
  size?: BrandLogoSize;
  priority?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<BrandLogoSize, string> = {
  sm: 'h-6 w-auto',
  md: 'h-8 w-auto',
  lg: 'h-10 w-auto',
};

/**
 * Logotipo oficial R2M con cápsula luminosa en modo oscuro para garantizar
 * legibilidad total del dígito índigo oscuro (#281880) junto a R y M.
 */
export function BrandLogo({
  size = 'md',
  priority = false,
  className,
}: BrandLogoProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-lg transition-colors',
        'dark:bg-white/95 dark:px-2.5 dark:py-1 dark:shadow-sm dark:ring-1 dark:ring-white/20',
        className,
      )}
    >
      <Image
        src="/brand/r2m-logo.png"
        alt="R2M"
        width={1024}
        height={367}
        priority={priority}
        className={cn(SIZE_CLASSES[size], 'select-none object-contain')}
      />
    </span>
  );
}
