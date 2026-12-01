import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mailbox, PenLine, Send } from "lucide-react";
import { LetterboxIllustration } from "./LetterboxIllustration";

const STEPS = [
  { icon: PenLine, title: "Write", text: "Write a letter to your favourite author." },
  {
    icon: Mailbox,
    title: "Post",
    text: "Drop it in the India Post letterbox at the festival venue.",
  },
  {
    icon: Send,
    title: "Delivered",
    text: "Your letter is handed to the author when they visit TLF.",
  },
];

/** Home-page row for the "Ek Chitthi, Dil Se…" letters-to-authors initiative with India Post. */
export function EkChitthiSection() {
  return (
    <section
      id="ek-chitthi"
      aria-labelledby="ek-chitthi-title"
      className="scroll-mt-20 bg-paper px-4 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        {/* Illustration on a haldi panel with the hero's double rule */}
        <div className="mx-auto w-full max-w-sm border border-ink/70 bg-haldi p-1.5 md:max-w-none">
          <div className="border border-ink/25 px-8 pt-8 pb-4">
            <LetterboxIllustration className="mx-auto w-full max-w-72" />
          </div>
        </div>

        <div>
          <p className="text-xs tracking-[0.3em] text-gold-deep uppercase">
            A letter to your favourite author
          </p>
          <h2 id="ek-chitthi-title" className="mt-3 text-4xl leading-tight sm:text-5xl">
            <em className="text-sindoor">Ek Chitthi, Dil Se…</em>
            <span lang="hi" className="mt-1 block font-deva-display text-3xl text-tlf-green">
              एक चिट्ठी, दिल से…
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">
            Is there an author whose words stayed with you? Tell them. An India Post letterbox waits
            at the festival for your letters — and each one will be handed to the author when they
            come to TLF.
          </p>

          <ol className="mt-8 grid gap-3 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="border-l-4 border-sindoor bg-blush px-4 py-4">
                <p className="flex items-center gap-2 font-display text-lg text-sindoor">
                  <Icon className="size-5" aria-hidden="true" />
                  <span>
                    <span className="sr-only">Step {i + 1}: </span>
                    {title}
                  </span>
                </p>
                <p className="mt-1 text-sm leading-snug">{text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="flex items-center gap-3 text-sm text-ink-muted">
              <Image
                src="/images/logos/india-post.png"
                alt="India Post"
                width={358}
                height={236}
                className="h-12 w-auto"
              />
              <span>
                In association with India Post,
                <br />
                TLF&rsquo;s Communication Partner
              </span>
            </p>
            <Link
              href="/in-the-news#maharashtra-times-ek-patra-dil-se"
              className="inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-sm hover:border-sindoor hover:text-sindoor"
            >
              Read about it in the news <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
