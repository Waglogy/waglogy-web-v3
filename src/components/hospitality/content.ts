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
  { title: "More guest reviews", body: "A QR card at the desk and a ready WhatsApp message to send after checkout." },
  { title: "Faster replies on WhatsApp", body: "Guests get a greeting straight away. Your staff get ready answers for the questions guests ask most." },
  { title: "Follow-up and confirmation", body: "Ready messages, clear advance payment steps and one simple list, so fewer enquiries are forgotten." },
];

export type Package = {
  name: string;
  forWho: string;
  price: string;
  payment: string;
  features: string[];
  highlight?: boolean;
};

/** Names must match PUBLIC_PACKAGES in the backend's leadRoutes.js, or the enquiry form is rejected. */
export const packages: Package[] = [
  {
    name: "The Direct Guest Loop",
    forWho: "Hotels and homestays that want all four steps set up together",
    price: "₹25,000",
    payment: "Half to start, half at launch",
    highlight: true,
    features: ["Catch, Reply, Secure and Return", "Staff training", "90 days of support"],
  },
  {
    name: "Catch",
    forWho: "Properties without a working website",
    price: "₹16,000",
    payment: "Half to start, half at launch",
    features: ["Website on your own domain", "Google profile completed", "First year of domain and hosting", "30 days of support"],
  },
  {
    name: "Reply",
    forWho: "Properties that are slow to answer enquiries",
    price: "₹5,000",
    payment: "Paid at the start",
    features: ["WhatsApp Business setup", "Greeting and ready answers", "Staff training", "30 days of support"],
  },
  {
    name: "Secure",
    forWho: "Properties where guests ask the price, then go quiet",
    price: "₹5,000",
    payment: "Paid at the start",
    features: ["Follow-up messages", "Advance payment steps", "Booking confirmations", "Enquiry list", "30 days of support"],
  },
  {
    name: "Return",
    forWho: "Properties that want more reviews and repeat guests",
    price: "₹4,000",
    payment: "Paid at the start",
    features: ["Review QR card", "Review request messages", "Messages for past guests who agree to them", "30 days of support"],
  },
  {
    name: "Group / Agency",
    forWho: "Hotel groups and travel agencies",
    price: "On request",
    payment: "Agreed with you",
    features: ["Planned around your properties or packages"],
  },
];

export const guarantees = [
  { title: "Live in 14 days", body: "Your website and Google profile go live within 14 days of receiving your photos, rates and details. If we’re late, you don’t pay the second half." },
  { title: "Start with one step", body: "Move to the full Direct Guest Loop within 60 days, and we take what you’ve already paid off the price." },
  { title: "Numbers, not promises", body: "We record your starting point before we begin — reply time, missed enquiries, confirmed enquiries and direct bookings — then show you what has changed." },
];

export const foundingOffer = {
  title: "First two hotels",
  body: "We’re starting the full Direct Guest Loop with only two hotels, so each one gets our full attention.",
};

export const hospitalityFaqs: FAQ[] = [
  {
    question: "Can you guarantee my homestay will be recommended by ChatGPT?",
    answer: "No one can honestly guarantee what an AI tool will say. What we do is build every signal these tools rely on — your own website, a complete Google profile, fresh reviews, consistent listings and clear answers to travellers’ questions.",
  },
  {
    question: "I already get bookings from MakeMyTrip and Booking.com. Why do I need this?",
    answer: "Keep them — they bring guests. But every booking pays 15–25% commission. A good website and Google profile move repeat and returning guests to direct WhatsApp bookings. You keep the commission on every booking that moves.",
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
    question: "Is there a monthly fee?",
    answer: "No. Each price is paid once. The first year of domain and hosting is included when we build your website, and renewal is ₹5,500 a year after that.",
  },
  {
    question: "Do you only work in Gangtok?",
    answer: "We are based in Gangtok and work with hotels and homestays across Sikkim — North Sikkim, Silk Route, West and South Sikkim — and nearby hill areas.",
  },
];
