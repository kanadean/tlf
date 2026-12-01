import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarClock, Mailbox, PenLine, Send } from "lucide-react";
import { LetterboxIllustration } from "./LetterboxIllustration";

const POSTCARD_STEPS = [
  "Collect a free Special TLF Post Card at the festival",
  "Write to someone you love",
  "Post it in the TLF–India Post Post Box at the venue",
];

const STEPS = [
  { icon: PenLine, title: "Write", text: "Write a letter to your favourite author." },
  {
    icon: Mailbox,
    title: "Post",
    text: "Drop it in the TLF–India Post letterbox at the venue by 3rd December.",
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
            Is there an author whose words stayed with you? Tell them. A TLF–India Post letterbox
            waits at the venue for your letters — and each one will be handed to the author when
            they come to TLF.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 border border-sindoor px-3 py-1.5 text-sm text-sindoor">
            <CalendarClock className="size-4" aria-hidden="true" />
            <span>
              Last date to post your letter: <strong className="font-semibold">3rd December</strong>
            </span>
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

      {/* Second invitation: free TLF post cards to loved ones, during the festival */}
      <div className="mx-auto mt-14 max-w-6xl border border-ink/70 bg-haldi p-1.5 sm:mt-16">
        <div className="grid items-center gap-8 border border-ink/25 px-6 py-8 sm:px-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12">
          <PostcardIllustration className="mx-auto w-56 sm:w-64" />
          <div>
            <p className="text-xs tracking-[0.3em] text-gold-deep uppercase">
              During TLF-2026 · free
            </p>
            <h3 className="mt-2 font-display text-3xl leading-tight">
              Write to your loved ones on a <em className="text-sindoor">Special TLF Post Card</em>
            </h3>
            <ol className="mt-5 space-y-1.5 text-ink-muted">
              {POSTCARD_STEPS.map((step, i) => (
                <li key={step} className="flex items-baseline gap-2">
                  <span className="font-display text-lg text-sindoor">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-4">India Post will deliver it anywhere in India.</p>
            <p className="mt-5 inline-flex items-center gap-2 border-l-4 border-tlf-green bg-paper px-3 py-1.5 text-sm text-tlf-green">
              <CalendarClock className="size-4" aria-hidden="true" />
              <span>
                Post between <strong className="font-semibold">4th and 6th December</strong>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A TLF picture post card, flat and hand-drawn: message lines, stamp and postmark. */
function PostcardIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-4 130 90)">
        <rect
          x="10"
          y="14"
          width="240"
          height="152"
          rx="4"
          className="fill-paper stroke-ink"
          strokeWidth="2.5"
        />
        {/* divider between message and address */}
        <path d="M130 30v120" className="stroke-rule" strokeWidth="2" />
        {/* message lines + heart */}
        <path d="M26 50h86M26 68h76M26 86h88M26 104h64" className="stroke-ink/50" strokeWidth="2" />
        <path d="M30 128c-5-8 5-13 8-5 3-8 13-3 8 5l-8 8z" className="fill-sindoor" />
        {/* address lines */}
        <path d="M146 104h88M146 122h88M146 140h60" className="stroke-ink/50" strokeWidth="2" />
        {/* stamp */}
        <rect
          x="200"
          y="28"
          width="36"
          height="44"
          rx="1"
          className="fill-tlf-green stroke-gold"
          strokeWidth="2"
          strokeDasharray="3 2.5"
        />
        <text x="218" y="55" textAnchor="middle" className="fill-tlf-gold font-display text-[11px]">
          TLF
        </text>
        {/* postmark */}
        <circle cx="190" cy="62" r="17" className="stroke-sindoor/70" strokeWidth="1.5" />
        <path
          d="M172 56c8-4 14 4 22 0s14 4 22 0M172 66c8-4 14 4 22 0s14 4 22 0"
          className="stroke-sindoor/70"
          strokeWidth="1.5"
        />
        <text x="26" y="34" className="fill-gold-deep font-display text-[9px] tracking-[0.2em]">
          POST CARD
        </text>
      </g>
    </svg>
  );
}
