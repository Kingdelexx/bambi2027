import type { CouplePhoto } from "@/types/wedding";

export const WEDDING_INFO = {
  brand: "Bambi2027",
  tagline: "Two Families. One Love. Forever Begins.",
  subtitle: "Our Forever Begins",
  eventTitle: "Traditional Marriage Ceremony",
  bride: {
    fullName: "Abiola Unekwuojo Ajayi",
    firstName: "Abiola",
    parents: "Mr and Mrs Ajayi Friday",
    hometown: "Oturkpo Ojile, Ankpa, Kogi State",
  },
  groom: {
    fullName: "Bamidele Opeyemi Adedeji",
    firstName: "Bamidele",
    parents: "Mr and Mrs Bashir Adedeji",
    hometown: "Kajola, Okeho, Oyo State",
  },
  dateDisplay: "Saturday, 13 March 2027",
  shortDateDisplay: "13 March 2027",
  timeDisplay: "10:00 AM prompt",
  shortTimeDisplay: "10:00 AM",
  /**
   * 13 March 2027 at 10:00 AM in Africa/Lagos (WAT, UTC+1, no DST)
   */
  isoDateTimeLagos: "2027-03-13T10:00:00+01:00",
  timezone: "Africa/Lagos",
  venue: {
    name: "Ajayi Compound",
    addressLine: "Owode Yewa, Ogun State, Nigeria",
    shortAddress: "Ajayi Compound, Owode Yewa, Ogun State",
    mapsUrl:
      process.env.NEXT_PUBLIC_VENUE_MAPS_URL ||
      "https://www.google.com/maps/search/?api=1&query=Ajayi+Compound+Owode+Yewa+Ogun+State+Nigeria",
  },
  closingQuote:
    "Your presence will make our celebration complete. We look forward to sharing this beautiful beginning with you.",
  audio: {
    /**
     * Place your supplied wedding soundtrack at public/audio/wedding-theme.mp3
     * Playback only begins when the guest explicitly clicks Play.
     */
    src: "/audio/wedding-theme.mp3",
    title: "Bambi2027 — Celebration Melody",
  },
  googleForms: {
    /**
     * Set NEXT_PUBLIC_RSVP_GOOGLE_FORM_URL and NEXT_PUBLIC_WISHES_GOOGLE_FORM_URL
     * in .env.local to override these default Google Form URLs.
     */
    rsvpUrl:
      process.env.NEXT_PUBLIC_RSVP_GOOGLE_FORM_URL ||
      "https://docs.google.com/forms/d/e/1FAIpQLSc3HD0l6JfsDzHFJKyefgzVTk36xEGfxh2gRBpmnexCgU4CvA/viewform?usp=publish-editor",
    wishesUrl:
      process.env.NEXT_PUBLIC_WISHES_GOOGLE_FORM_URL ||
      "https://docs.google.com/forms/d/e/1FAIpQLSe8xMJy-bvMYvbDTiVnnY7nRRb8Wg9veSYUArDGekvM9J-x_Q/viewform?usp=publish-editor",
  },
} as const;

/**
 * Add or reorder couple photographs here after placing files in /public/images/couple/
 */
export const COUPLE_PHOTOS: CouplePhoto[] = [
  {
    id: "portrait-close",
    src: "/images/couple/couple-portrait-1.jpg",
    alt: "Bamidele Opeyemi Adedeji and Abiola Unekwuojo Ajayi in burgundy traditional attire",
    caption: "Bamidele & Abiola",
    objectPosition: "center 20%",
    aspect: "portrait",
  },
  {
    id: "portrait-full",
    src: "/images/couple/couple-full-portrait.jpg",
    alt: "Bamidele and Abiola standing together in matching burgundy and rose traditional wear",
    caption: "Rooted in heritage and grace",
    objectPosition: "center 18%",
    aspect: "portrait",
  },
  {
    id: "joyful-moment",
    src: "/images/couple/couple-joyful-moment.jpg",
    alt: "Bamidele and Abiola sharing a joyful laugh and dance together",
    caption: "Joy shared in every moment",
    objectPosition: "32% 20%",
    aspect: "editorial",
  },
  {
    id: "bride-solo",
    src: "/images/couple/bride-portrait.jpg",
    alt: "Abiola Unekwuojo Ajayi smiling in burgundy lace and pink beaded fringe",
    caption: "Abiola Unekwuojo Ajayi",
    objectPosition: "center 15%",
    aspect: "portrait",
  },
];
