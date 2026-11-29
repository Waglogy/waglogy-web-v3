/**
 * Hospitality landing page (/hospitality) — all copy and prices live here.
 * Edit this file to change wording, packages or prices; layout reads from it.
 * Proof projects are fetched from the API (see page.tsx) — not hardcoded.
 */
import type { FAQ } from "@/lib/seo/faqs";

export const WHATSAPP_NUMBER = "919733814168";
export const WHATSAPP_TEXT =
  "Hi Waglogy, I own a hotel/homestay in Sikkim and want to know more about getting more direct bookings.";

/** Hotel projects shown as real proof (hero screenshot comes from the projects API). */
export const PROOF = [
  { slug: "jewel-himalayan-heights", place: "Gangtok" },
  { slug: "jewel-kongchen", place: "Lachung, North Sikkim" },
];

/** Admin-panel screenshot from the Jewel Himalayan Heights project (projects API gallery). */
export const ADMIN_SCREENSHOT =
  "https://res.cloudinary.com/drpnb15uy/image/upload/v1791526137/waglogy/projects/gallery/lhlrnrrxeadhn0zewd36.png";

/**
 * Real findings from the hotels & homestays we checked across Sikkim, 27–28 Nov 2026
 * (counts verified against our lead records). Update when you re-run the check.
 */
export const FINDINGS = {
  checked: 20,
  items: [
    { n: "5", text: "had a website link on Google or Facebook that led to an error page or an expired domain." },
    { n: "13", text: "had no website of their own at all." },
    { n: "7", text: "were rated 4.4★ or higher — and still had nowhere to book them directly." },
    { n: "4", text: "were missing from Google Maps or had a listing nobody had claimed." },
  ],
  footnote: "For several of them, Google’s AI summary described the property using a third-party listing site — not the owner’s own page.",
};

/** What we do — plain list, no icons. Keep each line short. */
export const pillars = [
  { title: "A website on your own domain", body: "Rooms, photos, prices, and a WhatsApp button. You can edit it yourself." },
  { title: "Google Maps, fixed", body: "Claimed, completed, duplicates removed, phone and website added." },
  { title: "Written for AI search", body: "Clear answers to what guests ask — permits, routes, season — in a form ChatGPT and Google’s AI can read." },
  { title: "Reviews, every week", body: "A QR card at the desk and an automatic WhatsApp message after checkout." },
  { title: "WhatsApp that answers at midnight", body: "An assistant handles price, availability and permit questions, then hands the guest to you." },
  { title: "A report every month", body: "Calls, enquiries and reviews against where you started — and what AI says about you." },
];

export type Package = {
  name: string;
  forWho: string;
  setup: string;
  monthly: string;
  term: string;
  features: string[];
  highlight?: boolean;
};

export const packages: Package[] = [
  {
    name: "Get Found",
    forWho: "Small homestays (2–6 rooms)",
    setup: "₹14,999",
    monthly: "₹1,999",
    term: "12-month plan",
    features: [
      "Website on your own domain",
      "WhatsApp booking button",
      "Google Business Profile claimed & completed",
      "Consistent listings across ~15 directories",
      "AI-ready FAQ & structured data",
      "Hosting, domain & updates included",
    ],
  },
  {
    name: "Get Booked",
    forWho: "Homestays & small hotels with good reviews",
    setup: "₹29,999",
    monthly: "₹4,999",
    term: "6-month plan",
    highlight: true,
    features: [
      "Everything in Get Found",
      "Review engine (QR + automatic WhatsApp requests)",
      "24/7 AI WhatsApp assistant",
      "AI search visibility content & listings",
      "Monthly Google posts",
      "Monthly results report incl. AI recommendation check",
    ],
  },
  {
    name: "Hotel Pro",
    forWho: "Hotels with 10+ rooms",
    setup: "₹49,999",
    monthly: "₹7,999",
    term: "6-month plan",
    features: [
      "Everything in Get Booked",
      "Multi-room-type pages & offers",
      "Travel-agent partner page",
      "Event / group enquiry flow",
      "Priority support",
    ],
  },
  {
    name: "Group / Agency",
    forWho: "Hotel groups & travel agencies",
    setup: "From ₹75,000",
    monthly: "From ₹12,000",
    term: "12-month plan",
    features: [
      "One site for all your properties or packages",
      "Circuit itinerary pages (Silk Route, North Sikkim…)",
      "Google profiles for every property",
      "Shared enquiry pipeline (CRM)",
      "Himato itinerary tool for agents (optional)",
    ],
  },
];

export const guarantees = [
  { title: "Live in 14 days", body: "Your website and Google profile go live within 14 days of receiving your photos and details." },
  { title: "20+ new reviews in 90 days", body: "On Get Booked and above: if the review engine doesn’t bring 20+ new Google reviews in 90 days, your next month is free." },
  { title: "Numbers, not promises", body: "We record your starting point before we begin — reviews, Maps calls, enquiries, AI mentions — and report against it every month." },
];

export const foundingOffer = {
  title: "Founding client offer",
  body: "First 5 properties: 30% off the setup fee — in return for a testimonial and sharing your before/after results.",
};

export const hospitalityFaqs: FAQ[] = [
  {
    question: "Can you guarantee my homestay will be recommended by ChatGPT?",
    answer: "No one can honestly guarantee what an AI tool will say. What we do is build every signal these tools rely on — your own website, a complete Google profile, fresh reviews, consistent listings and clear answers to travellers’ questions — and we check and report your AI visibility every month.",
  },
  {
    question: "I already get bookings from MakeMyTrip and Booking.com. Why do I need this?",
    answer: "Keep them — they bring guests. But every booking pays 15–25% commission. A good website and Google profile move repeat and returning guests to direct WhatsApp bookings. Moving just 2–3 bookings a month usually covers the monthly fee.",
  },
  {
    question: "What do you need from me to get started?",
    answer: "Your property photos, room types and prices, your WhatsApp number, and access to (or permission to claim) your Google listing. We handle the rest.",
  },
  {
    question: "Who owns the website and domain?",
    answer: "You do. We register the domain in your name and your Google profile stays in your control.",
  },
  {
    question: "What if business is slow in the monsoon season?",
    answer: "You can pay yearly in peak season (with 2 months free) so there is nothing to pay in the off-season.",
  },
  {
    question: "Do you only work in Gangtok?",
    answer: "We are based in Gangtok and work with hotels and homestays across Sikkim — North Sikkim, Silk Route, West and South Sikkim — and nearby hill areas.",
  },
];
