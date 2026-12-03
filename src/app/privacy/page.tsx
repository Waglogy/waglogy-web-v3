import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { siteConfig } from "@/config/site";
import { sharedOpenGraph } from "@/lib/seo/og";

const description =
  "What personal information Waglogy collects through waglogy.com, why we collect it, who can see it and how to have it corrected or deleted.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "https://waglogy.com/privacy" },
  openGraph: { ...sharedOpenGraph, url: "https://waglogy.com/privacy", title: "Privacy Policy", description },
};

// Keep in step with the forms, analytics and hosting the site actually uses.
const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      `This website is run by Tech Waglogy LLP ("Waglogy", "we"), ${siteConfig.location.address}, India. For anything about your information, email ${siteConfig.contact.email} or call ${siteConfig.contact.phone}.`,
    ],
  },
  {
    heading: "What we collect",
    list: [
      "Project enquiries: your name, email, phone number, organisation, budget range and what you tell us about your project.",
      "Hotel and homestay checks: your name, WhatsApp number, property name and location, and, if you give them, your email, a link and the plan you are interested in.",
      "Newsletter: your email address.",
      "With each form: your IP address. Enquiries can also include the first page you visited, the page you sent the form from and the website that sent you to us.",
      "Visits: Google Analytics collects information such as pages viewed, device and browser type, approximate location, and clicks on our phone and WhatsApp links.",
    ],
  },
  {
    heading: "How we use it",
    list: [
      "To reply to you, prepare a quote and carry out work you ask for.",
      "To check your property's online presence when you request it.",
      "To send our newsletter if you signed up.",
      "To stop spam and misuse of our forms.",
      "To understand which pages are useful and improve the website.",
    ],
    paragraphs: ["We use your information only for the reasons below. We do not sell it."],
  },
  {
    heading: "Cookies and browser storage",
    paragraphs: [
      "Google Analytics and Google Tag Manager may set cookies to measure visits. You can block or delete cookies in your browser and the website will still work.",
      "We also use your browser's own storage to remember your light or dark theme and, until you close the tab, the page you first arrived on.",
    ],
  },
  {
    heading: "Who else handles it",
    paragraphs: ["We use other companies to run this website and reply to you. They process information under their own terms, and some may store it outside India."],
    list: [
      "Google, for analytics, email and the map on our website.",
      "MongoDB Atlas, for our database.",
      "Our cloud hosting provider, for running the website.",
      "WhatsApp, if you choose to message us there or ask us to reply there.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep enquiries for as long as we need them to reply, do the work and meet legal or accounting duties. We keep newsletter addresses until you unsubscribe. You can ask us to delete your information sooner.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      `You can ask to see, correct or delete the personal information we hold about you, withdraw your consent, unsubscribe from the newsletter or make a complaint. Email ${siteConfig.contact.email} with your request. We may need to confirm who you are first, and we may have to keep some records where the law requires it.`,
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "This website uses an encrypted connection, and access to enquiries is limited to our team through a password-protected system. No online service can be completely secure, so please do not send passwords, card details or identity documents through our forms.",
    ],
  },
  {
    heading: "Children",
    paragraphs: ["Our services are for businesses. We do not knowingly collect information from anyone under 18."],
  },
  {
    heading: "Changes",
    paragraphs: ["If we change how we handle information, we will update this page and the date at the top."],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="3 December 2026"
      intro="This page explains what personal information we collect on waglogy.com, why we collect it and what you can ask us to do with it."
      sections={sections}
    />
  );
}
