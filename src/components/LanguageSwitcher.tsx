import { languages, type Language } from '@/data/translations';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/format';

const labels: Record<Language, { text: string; lang: string }> = {
  en: { text: 'EN', lang: 'en' },
  ta: { text: 'தமிழ்', lang: 'ta' },
};

interface LanguageSwitcherProps {
  /** `light` for transparent header over photography, `dark` for white surfaces. */
  tone?: 'light' | 'dark';
  className?: string;
}

/** EN | தமிழ் segmented toggle. Switches instantly, no reload. */
export function LanguageSwitcher({ tone = 'dark', className }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage();
  const light = tone === 'light';

  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className={cn(
        'inline-flex shrink-0 items-center rounded-full p-0.5 ring-1 transition-colors duration-500',
        light ? 'bg-white/10 ring-white/30 backdrop-blur-md' : 'bg-mist ring-line',
        className,
      )}
    >
      {languages.map((code) => {
        const active = lang === code;
        const label = labels[code];
        return (
          <button
            key={code}
            type="button"
            lang={label.lang}
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={cn(
              'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-1.5 text-sm font-semibold transition-colors duration-300 min-[400px]:px-2 sm:px-3.5',
              code === 'ta' && (lang === 'ta' ? 'font-tamil' : 'font-tamil-system'),
              active
                ? light
                  ? 'bg-white text-navy-900 shadow-sm'
                  : 'bg-navy-900 text-white shadow-sm'
                : light
                  ? 'text-white/85 hover:bg-white/15 hover:text-white'
                  : 'text-navy-800 hover:bg-white',
            )}
          >
            {label.text}
          </button>
        );
      })}
    </div>
  );
}
