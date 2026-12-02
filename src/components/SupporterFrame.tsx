import Image from "next/image";
import { Ornament } from "./Ornament";

type Supporter = { label: string; name: string; logo: string; width: number; height: number };

type Props = {
  supporter: Supporter;
  /** Rendered logo width in px (height follows the artwork). */
  logoWidth: number;
  /** Heading level for the label — the footer uses a real heading, the hero a paragraph. */
  as?: "h2" | "p";
  className?: string;
};

/** Gold-and-sindoor corner fleuron, set over the frame's corners. */
function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`absolute size-5 ${className}`} aria-hidden="true">
      <path d="M10 1l9 9-9 9-9-9z" className="fill-haldi stroke-gold" strokeWidth="1.5" />
      <path d="M10 5l5 5-5 5-5-5z" className="fill-gold" />
      <circle cx="10" cy="10" r="1.8" className="fill-sindoor" />
    </svg>
  );
}

/**
 * A framed cartouche for a supporter's logo: a gold double border with an inner sindoor
 * hairline, corner fleurons, a haldi ground and the festival's fleuron under the label.
 * Gives a black-and-white logo some of the festival's colour without altering the logo.
 */
export function SupporterFrame({ supporter, logoWidth, as: Label = "p", className = "" }: Props) {
  return (
    <div
      className={`relative inline-block border-4 border-double border-gold bg-haldi ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-1.5 border border-sindoor/35"
        aria-hidden="true"
      />
      <Corner className="-top-3 -left-3" />
      <Corner className="-top-3 -right-3" />
      <Corner className="-bottom-3 -left-3" />
      <Corner className="-right-3 -bottom-3" />

      <div className="flex flex-col items-center px-8 pt-6 pb-7 text-center sm:px-12">
        <Label className="font-display text-base tracking-wide text-sindoor italic sm:text-lg">
          {supporter.label}
        </Label>
        <Ornament className="mt-2 w-28 sm:w-32" />
        <Image
          src={supporter.logo}
          alt={supporter.name}
          width={supporter.width}
          height={supporter.height}
          sizes={`${logoWidth}px`}
          style={{ width: logoWidth }}
          className="mt-4 h-auto"
        />
      </div>
    </div>
  );
}
