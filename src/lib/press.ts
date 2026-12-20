// Press coverage of TLF-2026 (clippings in ContentReference/Press Coverage/, named
// <Paper>-<YYYY-MM-DD>-<topic>.jpeg — first three supplied 30 Nov 2026, the rest 19 Dec 2026; the
// "-date-stamped" copy of the Maharashtra Times Shanta Gokhale report is not used). Headlines are transcribed from the clippings; the English
// line only translates the headline. Dates are shown only where the clipping or its date stamp
// gives one (the Gangal clipping is stamped "5 डिसेंबर 27" — read as 2026).

export type Clipping = {
  slug: string;
  /** "before" = announcements ahead of the festival; "festival" = reports from it. */
  phase: "before" | "festival";
  /** Omitted when the clipping doesn't show the paper's name. */
  publication?: string;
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

const MT = { publication: "Maharashtra Times", publicationNative: "महाराष्ट्र टाइम्स" };
const LOKSATTA = { publication: "Loksatta", publicationNative: "लोकसत्ता" };

export const CLIPPINGS: Clipping[] = [
  // Ahead of the festival
  {
    slug: "maharashtra-times-literature-festival",
    phase: "before",
    ...MT,
    headline: "ठाण्यात लिटरेचर फेस्टिव्हल",
    lang: "mr",
    english: "A literature festival in Thane",
    date: "3rd December 2026",
    image: {
      src: "/images/press/maharashtra-times-literature-festival.jpg",
      width: 1600,
      height: 1187,
    },
  },
  {
    slug: "loksatta-girish-kuber",
    phase: "before",
    ...LOKSATTA,
    kicker: "ठाणे साहित्य महोत्सव",
    headline: "‘लोकसत्ता’चे संपादक गिरीश कुबेर यांची मुलाखत",
    lang: "mr",
    english: "An interview with Loksatta editor Girish Kuber",
    image: { src: "/images/press/loksatta-girish-kuber.jpg", width: 631, height: 1600 },
  },
  {
    slug: "maharashtra-times-ek-patra-dil-se",
    phase: "before",
    ...MT,
    kicker: "टपाल खात्याच्या सहभागातून ‘एक पत्र, दिल से...’ उपक्रम",
    headline: "पत्रातून साधणार आवडत्या लेखकांशी संवाद",
    lang: "mr",
    english: "Write a letter to your favourite author — ‘Ek Patra, Dil Se…’, with India Post",
    date: "3rd December 2026",
    image: { src: "/images/press/maharashtra-times-ek-patra-dil-se.jpg", width: 1600, height: 641 },
  },
  {
    slug: "ranangan-abhiwachan",
    phase: "before",
    ...MT,
    headline: "अभिवाचनातून ‘रणांगण’ पुन्हा रंगमंचावर",
    lang: "mr",
    english: "‘Ranangan’ returns to the stage as a dramatised reading",
    date: "3rd December 2026",
    image: { src: "/images/press/ranangan-abhiwachan.jpg", width: 1456, height: 656 },
  },
  {
    slug: "maharashtra-times-festival-opens-today",
    phase: "before",
    ...MT,
    headline: "ठाणे लिटरेचर फेस्टिव्हल आजपासून",
    lang: "mr",
    english: "Thane Literature Festival begins today",
    date: "4th December 2026",
    image: {
      src: "/images/press/maharashtra-times-festival-opens-today.jpg",
      width: 1600,
      height: 1509,
    },
  },

  // From the festival
  {
    slug: "loksatta-dinkar-gangal",
    phase: "festival",
    ...LOKSATTA,
    headline: "‘सांस्कृतिक प्रबोधनासाठी नव्या चळवळीची गरज’",
    lang: "mr",
    english: "‘A new movement is needed for cultural awakening’ — Dinkar Gangal",
    date: "5th December 2026",
    image: { src: "/images/press/loksatta-dinkar-gangal.jpg", width: 1280, height: 550 },
  },
  {
    slug: "loksatta-shanta-gokhale",
    phase: "festival",
    ...LOKSATTA,
    kicker: "ज्येष्ठ लेखिका शांता गोखले यांचे प्रतिपादन",
    headline: "लेखकाने उत्तम निरीक्षक असणे आवश्यक!",
    lang: "mr",
    english: "A writer must be a keen observer! — Shanta Gokhale",
    image: { src: "/images/press/loksatta-shanta-gokhale.jpg", width: 613, height: 715 },
  },
  {
    slug: "maharashtra-times-shanta-gokhale",
    phase: "festival",
    ...MT,
    kicker: "ठाणे लिटरेचर फेस्टिव्हलमध्ये सन्मान",
    headline: "शांता गोखले यांना जीवनगौरव पुरस्कार",
    lang: "mr",
    english: "Lifetime Achievement Award for Shanta Gokhale",
    date: "7th December 2026",
    image: { src: "/images/press/maharashtra-times-shanta-gokhale.jpg", width: 1493, height: 746 },
  },
  {
    slug: "loksatta-girish-kuber-language",
    phase: "festival",
    ...LOKSATTA,
    kicker: "ठाणे साहित्य महोत्सवात गिरीश कुबेर यांचे मत",
    headline: "भाषेकडे गांभीर्याने पाहिले जात नाही!",
    lang: "mr",
    english: "Language is not taken seriously! — Girish Kuber",
    date: "7th December 2026",
    image: { src: "/images/press/loksatta-girish-kuber-language.jpg", width: 1280, height: 827 },
  },
  {
    slug: "loksatta-ayaz-memon",
    phase: "festival",
    ...LOKSATTA,
    kicker: "ज्येष्ठ क्रीडा पत्रकार अयाझ मेमन यांचे मत",
    headline: "अन्य क्रीडा क्षेत्रांत आघाडी घेणे गरजेचे",
    lang: "mr",
    english: "India needs to lead in other sports too — Ayaz Memon",
    image: { src: "/images/press/loksatta-ayaz-memon.jpg", width: 500, height: 443 },
  },
  {
    slug: "loksatta-diwali-ank",
    phase: "festival",
    ...LOKSATTA,
    kicker: "साहित्य-संस्कृती",
    headline: "भविष्यात दिवाळी अंक डिजिटल",
    lang: "mr",
    english: "Diwali annuals will go digital",
    image: { src: "/images/press/loksatta-diwali-ank.jpg", width: 329, height: 1232 },
  },
];
