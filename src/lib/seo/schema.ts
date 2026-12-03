import { siteConfig } from "@/config/site";
import type { FAQ } from "./faqs";
import { SIKKIM_DISTRICTS } from "./areas";

/* ────────────────────────────────────────────────────────────
   Entity data — the semantic backbone for SEO + GEO.
   These arrays feed both structured data and (where useful) UI.
──────────────────────────────────────────────────────────── */

export const ORG_URL = siteConfig.url;
export const ORG_ID = `${ORG_URL}/#organization`;
export const WEBSITE_ID = `${ORG_URL}/#website`;
const LOGO = `${ORG_URL}/images/icon.png`;

/** Canonical services offered — entity attributes for Waglogy. */
export const SERVICES = [
  {
    slug: "ai-automation",
    name: "AI Automation & AI Agents",
    description:
      "AI automation systems, AI chatbots, AI agents, and intelligent workflow automation that eliminate repetitive tasks and help teams work faster.",
  },
  {
    slug: "application-development",
    name: "Custom Software Development",
    description:
      "Tailored web and mobile applications, admin panels, and internal tools built around a business's exact operational workflows.",
  },
  {
    slug: "web-development",
    name: "Web Application Development",
    description:
      "High-converting websites, dashboards, SaaS products, and e-commerce platforms engineered for performance and growth.",
  },
  {
    slug: "hosting",
    name: "Cloud Infrastructure & Hosting",
    description:
      "Secure, scalable, zero-downtime cloud hosting with CI/CD, monitoring, and 99.9% uptime.",
  },
  {
    slug: "ui-ux",
    name: "UI/UX Design",
    description:
      "User-centered interface and experience design that improves engagement and conversion.",
  },
  {
    slug: "consultancy",
    name: "Technical Strategy & Consulting",
    description:
      "Architecture audits, technology stack decisions, scaling plans, and code reviews for founders and teams.",
  },
] as const;

/** Industries served — entity relationships. */
export const INDUSTRIES = [
  "Startups",
  "Small and Medium Businesses",
  "Enterprises",
  "Local Businesses",
  "E-commerce",
  "Education",
  "Hospitality",
  "Travel",
];

/** Core technologies — entity relationships. */
export const TECHNOLOGIES = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Docker",
  "OpenAI",
  "Large Language Models",
  "AI Agents",
];

/** Everything Waglogy "knows about" — dense entity signal for AI/Google. */
export const KNOWS_ABOUT = [
  "Custom Software Development",
  "Web Application Development",
  "Mobile Application Development",
  "AI Automation",
  "AI Chatbots",
  "AI Agents",
  "Business Workflow Automation",
  "SaaS Product Development",
  "UI/UX Design",
  "Cloud Infrastructure",
  "Digital Transformation",
  ...TECHNOLOGIES,
];

/** Founders / key people — Person entities. */
export const PEOPLE: { name: string; jobTitle: string; sameAs?: string }[] = [
  {
    name: "Bhupesh Sharma",
    jobTitle: "Founder & Software Engineer",
  },
  {
    name: "Avishek Adhikari",
    jobTitle: "Co-Founder & Cloud Infrastructure Engineer",
  },
  {
    name: "Roshan Chhetri",
    jobTitle: "Co-Founder & AI Engineer",
  },
];

const SAME_AS = [
  siteConfig.social.linkedin,
  siteConfig.social.instagram,
  siteConfig.social.facebook,
  siteConfig.links.github,
  "https://x.com/waglogy",
];

/* ────────────────────────────────────────────────────────────
   Schema generators
──────────────────────────────────────────────────────────── */

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: "Tadong Metro Point",
  addressLocality: siteConfig.location.city,
  addressRegion: siteConfig.location.state,
  postalCode: siteConfig.location.postalCode,
  addressCountry: "IN",
};

/** Sikkim first, district by district, then the wider market. */
const areaServed = [
  { "@type": "State", name: "Sikkim" },
  ...SIKKIM_DISTRICTS.map((d) => ({
    "@type": "AdministrativeArea",
    name: `${d.name} District, Sikkim`,
  })),
  { "@type": "Place", name: "Northeast India" },
  { "@type": "Country", name: "India" },
  { "@type": "Place", name: "Worldwide" },
];

const geo = {
  "@type": "GeoCoordinates",
  latitude: siteConfig.location.lat,
  longitude: siteConfig.location.lng,
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: ["Waglogy", "Tech Waglogy LLP"],
    legalName: "Tech Waglogy LLP",
    url: ORG_URL,
    logo: LOGO,
    image: LOGO,
    slogan: "Turning ideas into scalable digital products.",
    description:
      "Waglogy is an AI-first software development company that builds custom software, web and mobile applications, AI chatbots, AI agents, and business workflow automation that help businesses improve operations and scale.",
    foundingDate: "2024",
    founders: PEOPLE.map((p) => ({
      "@type": "Person",
      name: p.name,
      jobTitle: p.jobTitle,
      ...(p.sameAs ? { sameAs: [p.sameAs] } : {}),
    })),
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 3, maxValue: 10 },
    address: postalAddress,
    geo,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.phone,
      contactType: "customer service",
      email: siteConfig.contact.email,
      availableLanguage: ["English", "Hindi", "Nepali"],
      areaServed: ["IN", "NP", "Worldwide"],
    },
    knowsAbout: KNOWS_ABOUT,
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software & AI Development Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.description,
          url: `${ORG_URL}/services/${s.slug}`,
        },
      })),
    },
    sameAs: SAME_AS,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: ORG_URL,
    description: siteConfig.description,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
    potentialAction: {
      "@type": "SearchAction",
      target: `${ORG_URL}/projects?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqPageSchema(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${ORG_URL}${item.path}`,
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  slug: string;
  /** Page path when the service lives outside /services (e.g. /hospitality). */
  path?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: `${ORG_URL}${opts.path ?? `/services/${opts.slug}`}`,
    serviceType: opts.name,
    provider: { "@id": ORG_ID },
    areaServed,
    audience: { "@type": "BusinessAudience", audienceType: INDUSTRIES.join(", ") },
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  slug: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    url: `${ORG_URL}/insights/${opts.slug}`,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified || opts.datePublished
      ? { dateModified: opts.dateModified || opts.datePublished }
      : {}),
    ...(opts.category ? { articleSection: opts.category } : {}),
    author: {
      "@type": opts.authorName && opts.authorName !== "Waglogy Team" ? "Person" : "Organization",
      name: opts.authorName || siteConfig.name,
    },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${ORG_URL}/insights/${opts.slug}` },
  };
}

export function projectSchema(opts: {
  title: string;
  description: string;
  slug: string;
  image?: string;
  tag?: string;
  client?: string;
  techStack?: string[];
  datePublished?: string;
  dateModified?: string;
}) {
  const url = `${ORG_URL}/projects/${opts.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: opts.title,
    headline: opts.title,
    description: opts.description,
    url,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.tag ? { genre: opts.tag } : {}),
    ...(opts.techStack?.length ? { keywords: opts.techStack.join(", ") } : {}),
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified || opts.datePublished
      ? { dateModified: opts.dateModified || opts.datePublished }
      : {}),
    creator: { "@id": ORG_ID },
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(opts.client
      ? { about: { "@type": "Organization", name: opts.client } }
      : {}),
  };
}
