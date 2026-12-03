import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import { siteConfig } from "@/config/site";
import { sharedOpenGraph } from "@/lib/seo/og";

const description =
  "The terms for using waglogy.com, including how prices, quotes, project agreements and website content work.";

export const metadata: Metadata = {
  title: "Terms of Use",
  description,
  alternates: { canonical: "https://waglogy.com/terms" },
  openGraph: { ...sharedOpenGraph, url: "https://waglogy.com/terms", title: "Terms of Use", description },
};

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    paragraphs: [
      `This website is run by Tech Waglogy LLP ("Waglogy", "we"), ${siteConfig.location.address}, India. These terms cover your use of the website. They do not replace any agreement you sign with us for a project.`,
    ],
  },
  {
    heading: "Prices and quotes",
    paragraphs: [
      "Prices and timelines on this website are a guide and may change. Sending an enquiry does not create a contract. Work starts only after we both agree in writing on the scope, price, timeline and payment terms.",
      "If a written project agreement says something different from this website, the agreement applies.",
    ],
  },
  {
    heading: "Articles and advice",
    paragraphs: [
      "Our articles are general information, not advice for your particular business. We try to keep them correct, but details such as prices, rules and other companies' services can change.",
      "We cannot guarantee a position on Google, a recommendation from an AI tool or a particular number of enquiries.",
    ],
  },
  {
    heading: "Using this website",
    paragraphs: [
      "Please do not misuse the website. That includes sending spam or false enquiries, trying to access private areas, spreading harmful code or disrupting the service.",
    ],
  },
  {
    heading: "Content and ownership",
    paragraphs: [
      "The Waglogy name, design, text and images on this website belong to us or are used with permission. Client names, logos and screenshots belong to their owners. You may share links and short extracts with credit, but please ask before copying more.",
      "Who owns the work we produce for a client is set out in that client's agreement.",
    ],
  },
  {
    heading: "Links to other websites",
    paragraphs: ["We link to client websites and other services. We do not control them and are not responsible for their content or how they handle your information."],
  },
  {
    heading: "Our responsibility",
    paragraphs: [
      "We provide this website as it is and cannot promise that it will always be available or free of errors. As far as the law allows, we are not responsible for losses that come from relying only on its general information. Nothing here limits responsibility that cannot be limited by law.",
    ],
  },
  {
    heading: "Privacy",
    paragraphs: ["Our Privacy Policy, linked at the bottom of every page, explains how we handle personal information."],
  },
  {
    heading: "Law",
    paragraphs: ["These terms follow the laws of India. The courts at Gangtok, Sikkim will have jurisdiction over any dispute about this website."],
  },
  {
    heading: "Changes and contact",
    paragraphs: [`We may update these terms and will change the date at the top when we do. Questions? Email ${siteConfig.contact.email}.`],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="3 December 2026"
      intro="These are the terms for using waglogy.com. We have kept them short and in plain language."
      sections={sections}
    />
  );
}
