import type { ResolvedSession } from "@/lib/markdown";
import { textLang } from "@/lib/languages";
import { KIND_LABEL } from "@/lib/programme";
import { SpeakerPortrait } from "./SpeakerPortrait";
import { TimeRange } from "./TimeRange";

type Props = { item: ResolvedSession };

/**
 * A programme item that isn't a talk — a reading, performance, break or ceremony.
 * Set quieter than a session card and not clickable; any summary shows inline.
 */
export function InterludeRow({ item }: Props) {
  // Readers/performers with a photo, as small round thumbnails like the session cards
  const withPhotos = item.speakers.filter((p) => p.photo);
  return (
    <div className="grid gap-x-8 gap-y-1 border-b border-rule bg-paper/70 py-3 sm:grid-cols-[8rem_1fr] sm:px-3">
      <p className="font-display text-base text-ink-muted">
        <TimeRange item={item} />
      </p>
      <div>
        <p className="flex flex-wrap items-baseline gap-x-3">
          <span
            lang={item.primaryLanguage ? textLang(item.title, item.primaryLanguage) : undefined}
            className="font-display text-lg italic [&:lang(hi)]:font-deva-display [&:lang(hi)]:not-italic [&:lang(mr)]:font-deva-display [&:lang(mr)]:not-italic"
          >
            {item.title}
          </span>
          <span className="text-xs tracking-[0.25em] text-gold-deep uppercase">
            {KIND_LABEL[item.kind]}
          </span>
        </p>
        {withPhotos.length > 0 && (
          <ul className="mt-2 flex -space-x-2" aria-hidden="true">
            {withPhotos.map((person) => (
              <li key={person.slug}>
                <SpeakerPortrait
                  speaker={person}
                  sizes="32px"
                  className="size-8 rounded-full text-[0.4rem] ring-2 ring-paper"
                />
              </li>
            ))}
          </ul>
        )}
        {item.summaryHtml && (
          <div
            className="prose-tlf text-sm text-ink-muted"
            dangerouslySetInnerHTML={{ __html: item.summaryHtml }}
          />
        )}
      </div>
    </div>
  );
}
