import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/format';

interface ContainerProps {
  as?: ElementType;
  /** `site` = 1280px page width, `narrow` = comfortable reading width. */
  size?: 'site' | 'narrow';
  className?: string;
  children: ReactNode;
}

/** Responsive page container with consistent horizontal padding. */
export function Container({ as: Tag = 'div', size = 'site', className, children }: ContainerProps) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full px-4 min-[400px]:px-5 sm:px-6 lg:px-8',
        size === 'site' ? 'max-w-site' : 'max-w-3xl',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
