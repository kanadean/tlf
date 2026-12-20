import type { Metadata } from "next";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Ornament } from "@/components/Ornament";
import { CLIPPINGS, type Clipping } from "@/lib/press";

export const metadata: Metadata = {
  title: "In the News",
  description: "Press coverage of the Thane Literature Festival 2026.",
};

// Reports from the festival first (newest coverage), then the announcements that preceded it.
const SECTIONS = [
  { phase: "festival", title: "From the festival" },
  { phase: "before", title: "Ahead of the festival" },
].map((s) => ({ ...s, items: CLIPPINGS.filter((c) => c.phase === s.phase) }));

function ClippingCard({ c }: { c: Clipping }) {
  const paper = c.publication ?? "Press clipping";
  return (
    <li className="mb-12 break-inside-avoid">
      <article id={c.slug} aria-labelledby={`${c.slug}-title`} className="scroll-mt-24">
        <a
          href={c.image.src}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block border border-rule bg-paper p-2 shadow-[6px_6px_0_var(--color-rule)]"
        >
          <Image
            src={c.image.src}
            alt={`${paper}: ${c.english}`}
            width={c.image.width}
            height={c.image.height}
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw"
            className="h-auto w-full"
          />
          <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-ink/80 px-2.5 py-1 text-xs text-paper opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="size-3.5" aria-hidden="true" /> Read full clipping
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
        </a>
        <p className="mt-5 text-xs tracking-[0.25em] text-gold-deep uppercase">
          {paper}
          {c.publicationNative && (
            <span lang="mr" className="ml-2 tracking-normal normal-case">
              · {c.publicationNative}
            </span>
          )}
          {c.date && <span className="tracking-normal normal-case"> · {c.date}</span>}
        </p>
        {c.kicker && (
          <p lang={c.lang} className="mt-2 text-sm text-sindoor">
            {c.kicker}
          </p>
        )}
        <h3
          id={`${c.slug}-title`}
          lang={c.lang}
          className={`mt-1 text-2xl leading-snug ${c.lang === "en" ? "font-display" : "font-deva-display"}`}
        >
          {c.headline}
        </h3>
        <p className="mt-2 text-sm text-ink-muted italic">{c.english}</p>
      </article>
    </li>
  );
}

export default function InTheNewsPage() {
  return (
    <main id="main" className="flex-1">
      <header className="bg-haldi px-4 pt-16 pb-12 text-center sm:px-8 sm:pt-24">
        <h1 className="text-5xl sm:text-7xl">
          TLF <em className="text-sindoor">in the News</em>
        </h1>
        <Ornament className="mx-auto mt-8" />
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-muted">
          What the papers are saying about the Thane Literature Festival 2026. Select a clipping to
          read it in full.
        </p>
      </header>

      {/* Clippings pinned like a scrapbook: masonry-style columns keep tall and wide cuttings tidy */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        {SECTIONS.map((section) => (
          <section
            key={section.phase}
            aria-labelledby={`press-${section.phase}`}
            className="mb-8 last:mb-0"
          >
            <div className="mb-10 flex items-center gap-4">
              <h2 id={`press-${section.phase}`} className="text-3xl whitespace-nowrap sm:text-4xl">
                {section.title}
              </h2>
              <span className="h-px flex-1 bg-rule" aria-hidden="true" />
              <span className="text-sm whitespace-nowrap text-ink-muted">
                {section.items.length} clippings
              </span>
            </div>
            <ul className="gap-10 sm:columns-2 lg:columns-3">
              {section.items.map((c) => (
                <ClippingCard key={c.slug} c={c} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
