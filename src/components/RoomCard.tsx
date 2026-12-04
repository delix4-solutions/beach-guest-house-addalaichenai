import { DoorOpen, ShowerHead, Sunrise, UsersRound, type LucideIcon } from 'lucide-react';
import type { Room } from '@/data/business';
import { useLanguage } from '@/hooks/useLanguage';
import { fill, formatLKR } from '@/utils/format';
import { whatsappUrl } from '@/utils/whatsapp';
import { Button } from './Button';
import { Photo } from './Photo';
import { WhatsAppIcon } from './WhatsAppIcon';

/** The three features confirmed for every room – nothing more is claimed. */
const features: ReadonlyArray<{ key: 'seaView' | 'balcony' | 'bathroom'; icon: LucideIcon }> = [
  { key: 'seaView', icon: Sunrise },
  { key: 'balcony', icon: DoorOpen },
  { key: 'bathroom', icon: ShowerHead },
];

export function RoomCard({ room }: { room: Room }) {
  const { t } = useLanguage();
  const name = t.rooms[room.id];
  const headingId = `room-${room.id}-title`;

  return (
    <article
      aria-labelledby={headingId}
      data-spotlight
      className="group card relative flex h-full flex-col overflow-clip transition-[box-shadow,transform] duration-500 ease-soft hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[3/2] overflow-clip bg-sand-100">
        <Photo
          name={`room-${room.id}`}
          sizes="(min-width: 1024px) 500px, (min-width: 768px) 50vw, 100vw"
          className="media-settle size-full object-[50%_60%] transition-[scale] duration-700 ease-soft group-hover:scale-[1.04]"
        />
        <p className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-1.5 text-sm font-semibold text-navy-900 shadow-soft backdrop-blur-sm">
          <span aria-hidden="true" className="size-2 rounded-full bg-sea-600" />
          {fill(t.rooms.available, { count: room.available })}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5 min-[400px]:p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h3 id={headingId} className="text-h3 font-medium ta:text-xl">
            {name}
          </h3>
          <p className="flex items-baseline gap-2">
            <span className="font-display text-[2rem] leading-none font-semibold tracking-tight text-navy-900">
              {formatLKR(room.pricePerNight)}
            </span>
            <span className="text-sm text-muted">{t.common.perNight}</span>
          </p>
        </div>

        <div className="mt-6 border-t border-line pt-6">
          <p className="text-sm font-semibold text-sea-700">{t.rooms.included}</p>
          <ul className="mt-3 grid gap-3">
            {room.maxGuests !== undefined && (
              <li className="flex items-center gap-3 text-ink">
                <span
                  aria-hidden="true"
                  className="inline-grid size-9 shrink-0 place-items-center rounded-xl bg-ocean-50 text-ocean-700"
                >
                  <UsersRound className="size-[1.125rem]" strokeWidth={1.75} />
                </span>
                {fill(t.rooms.maxGuests, { count: room.maxGuests })}
              </li>
            )}
            {features.map(({ key, icon: Icon }) => (
              <li key={key} className="flex items-center gap-3 text-ink">
                <span
                  aria-hidden="true"
                  className="inline-grid size-9 shrink-0 place-items-center rounded-xl bg-sea-50 text-sea-700"
                >
                  <Icon className="size-[1.125rem]" strokeWidth={1.75} />
                </span>
                {t.rooms[key]}
              </li>
            ))}
          </ul>
        </div>

        {/* Spacer keeps both cards' buttons aligned while guaranteeing breathing room. */}
        <div className="mt-auto pt-8">
          <Button
            href={whatsappUrl(t.whatsapp[room.id])}
            external
            variant="whatsapp"
            icon={WhatsAppIcon}
            fullWidth
            className="max-[399px]:gap-2 max-[399px]:text-[0.9375rem]"
          >
            {t.rooms.bookRoom}
            <span className="sr-only"> – {name}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
