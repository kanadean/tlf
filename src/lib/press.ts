// Press coverage of TLF-2026 (clippings supplied 30 Nov 2026, ContentReference/Press Coverage/).
// Headlines are transcribed from the clippings; the English line only translates the headline.
// Add a `date` once it is known — none is visible on the clippings.

export type Clipping = {
  slug: string;
  publication: string;
  publicationNative?: string;
  /** Headline as printed. */
  headline: string;
  lang: "mr" | "hi" | "en";
  /** Optional strap/sub-heading as printed. */
  kicker?: string;
  /** Plain-English gist of the headline. */
  english: string;
  date?: string;
  image: { src: string; width: number; height: number };
};

export const CLIPPINGS: Clipping[] = [
  {
    slug: "maharashtra-times-literature-festival",
    publication: "Maharashtra Times",
    publicationNative: "महाराष्ट्र टाइम्स",
    headline: "ठाण्यात लिटरेचर फेस्टिव्हल",
    lang: "mr",
    english: "A literature festival in Thane",
    image: {
      src: "/images/press/maharashtra-times-literature-festival.jpg",
      width: 1600,
      height: 1187,
    },
  },
  {
    slug: "loksatta-girish-kuber",
    publication: "Loksatta",
    publicationNative: "लोकसत्ता",
    kicker: "ठाणे साहित्य महोत्सव",
    headline: "‘लोकसत्ता’चे संपादक गिरीश कुबेर यांची मुलाखत",
    lang: "mr",
    english: "An interview with Loksatta editor Girish Kuber",
    image: { src: "/images/press/loksatta-girish-kuber.jpg", width: 631, height: 1600 },
  },
  {
    slug: "maharashtra-times-ek-patra-dil-se",
    publication: "Maharashtra Times",
    publicationNative: "महाराष्ट्र टाइम्स",
    kicker: "टपाल खात्याच्या सहभागातून ‘एक पत्र, दिल से...’ उपक्रम",
    headline: "पत्रातून साधणार आवडत्या लेखकांशी संवाद",
    lang: "mr",
    english: "Write a letter to your favourite author — ‘Ek Patra, Dil Se…’, with India Post",
    image: { src: "/images/press/maharashtra-times-ek-patra-dil-se.jpg", width: 1600, height: 641 },
  },
];
