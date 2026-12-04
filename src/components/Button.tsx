import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ComponentType, ReactNode } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/format';
import { externalLinkProps } from '@/utils/whatsapp';

export type ButtonVariant = 'primary' | 'whatsapp' | 'navy' | 'outline' | 'glass';
export type ButtonSize = 'md' | 'lg';

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' }>;

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconComponent;
  iconPosition?: 'start' | 'end';
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type LinkProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
    /** Opens in a new tab with rel="noopener noreferrer" and an SR hint. */
    external?: boolean;
  };

type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined };

export type ButtonProps = LinkProps | NativeButtonProps;

const base =
  'group relative inline-flex select-none items-center justify-center gap-2.5 rounded-full text-center font-semibold leading-snug ' +
  'transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-soft ' +
  'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const sizes: Record<ButtonSize, string> = {
  md: 'min-h-12 px-6 py-2.5 text-base',
  lg: 'min-h-14 px-8 py-3 text-base md:text-[1.0625rem]',
};

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-ocean-600 text-white shadow-soft hover:bg-ocean-700 hover:shadow-lift',
  whatsapp: 'btn-sheen bg-whatsapp text-navy-950 shadow-glow-whatsapp hover:bg-whatsapp-600',
  navy: 'bg-navy-900 text-white shadow-soft hover:bg-navy-800 hover:shadow-lift',
  outline:
    'border border-navy-900/15 bg-white text-navy-900 hover:border-navy-900/35 hover:bg-sand-50',
  glass:
    'border border-white/45 bg-white/10 text-white backdrop-blur-md hover:border-white/70 hover:bg-white/20',
};

export function Button(props: ButtonProps) {
  const { t } = useLanguage();
  const {
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'start',
    fullWidth,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(base, sizes[size], variants[variant], fullWidth && 'w-full', className);

  const iconEl = Icon ? (
    <Icon
      aria-hidden="true"
      className={cn(
        'size-5 shrink-0 transition-transform duration-300 ease-soft',
        iconPosition === 'end' && 'group-hover:translate-x-0.5',
      )}
    />
  ) : null;

  const content = (
    <>
      {iconPosition === 'start' && iconEl}
      <span>{children}</span>
      {iconPosition === 'end' && iconEl}
    </>
  );

  if (typeof rest.href === 'string') {
    const { external, ...anchorRest } = rest as Omit<LinkProps, keyof BaseProps>;
    return (
      <a className={classes} {...(external ? externalLinkProps : {})} {...anchorRest}>
        {content}
        {external && <span className="sr-only"> ({t.common.opensInNewTab})</span>}
      </a>
    );
  }

  const { type = 'button', ...buttonRest } = rest as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
