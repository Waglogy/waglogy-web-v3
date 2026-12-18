import Link from "next/link";
import WebsiteProof from "@/components/services/WebsiteProof";
import RelatedGuides from "@/components/insights/RelatedGuides";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLdScript from "@/components/seo/JsonLdScript";
import { serviceSchema, breadcrumbSchema, faqPageSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/config/site";
import { sharedOpenGraph } from "@/lib/seo/og";
import { SIKKIM_DISTRICTS } from "@/lib/seo/areas";

interface ServiceData {
  num: string;
  title: string;
  tagline: string;
  description: string;
  // Optional plain-language packages, shown for services where they help buyers
  // choose (currently website development). Only the business website starting
  // price (₹25,000) is owner-confirmed; everything else is quoted per project.
  packages?: { name: string; summary: string; includes: string[]; note: string }[];
  features: { title: string; text: string }[];
  process: { step: string; title: string; text: string }[];
  techStack: string[];
  faqs: { q: string; a: string }[];
  color: "primary" | "accent";
}

const servicesData: Record<string, ServiceData> = {
  "web-development": {
    num: "01",
    title: "Website Design in Gangtok, Sikkim",
    tagline: "Websites for businesses in Gangtok and across Sikkim.",
    description:
      "Waglogy is a website design company in Gangtok. From our office in Tadong, we design and develop websites for businesses in Gangtok and across Sikkim. From company websites to travel booking platforms and online stores, we help customers understand your services and get in touch with your team.",
    // TODO(owner): Confirm before publishing —
    //   1) Delivery timelines are agreed after reviewing the project scope.
    //   2) Only advertise online payments / bookings for packages where the
    //      customer actually has (or will set up) the required provider account.
    packages: [
      {
        name: "Business Website",
        summary:
          "A professional website that introduces your business, shows your services, and makes it easy for customers to reach you.",
        includes: [
          "Responsive layouts for mobile, tablet, and desktop",
          "Core pages — Home, About, Services, Gallery, Contact",
          "Enquiry and contact form",
          "One-tap WhatsApp and call buttons",
          "Google Maps location and business details",
          "Page titles, descriptions, sitemap, and basic technical SEO",
        ],
        note: "Starts around ₹25,000. Final price and timeline in your quote.",
      },
      {
        name: "Booking & Enquiry Website",
        summary:
          "For hotels, homestays, tour operators, and service businesses that take bookings or enquiries online.",
        includes: [
          "Everything in the Business Website",
          "Online booking or enquiry system",
          "Room, package, or tour listings with photos",
          "Automatic email alerts for every new booking",
          "Seasonal offers and availability details",
        ],
        note: "Pricing and timeline shared in your quote.",
      },
      {
        name: "Online Store",
        summary:
          "Sell your products online with a store your team can manage without any coding.",
        includes: [
          "Product catalogue with categories and search",
          "Shopping cart and secure checkout",
          "Online payments (UPI / cards) where you have a payment account",
          "Order and stock management",
          "Customer enquiry and support options",
        ],
        note: "Pricing and timeline shared in your quote.",
      },
    ],
    features: [
      {
        title: "Pages Search Engines Can Read",
        text: "Your main page content is delivered in the initial HTML, making it accessible to visitors and search engines without waiting for client-side scripts.",
      },
      {
        title: "Responsive Design",
        text: "Layouts adapt to phones, tablets, and desktops, with readable text, clear navigation, and easy-to-use enquiry forms.",
      },
      {
        title: "Performance Optimized",
        text: "We optimise images, fonts, and page scripts, then check loading performance before launch. Results depend on the content, hosting, and connection.",
      },
      {
        title: "CMS Integration",
        text: "If you need to manage content yourself, we can include an editor for services, photos, products, or articles in your project scope.",
      },
      {
        title: "Analytics & Tracking",
        text: "We can configure analytics and enquiry tracking for the actions that matter to your business, such as form submissions, calls, and WhatsApp clicks.",
      },
      {
        title: "SEO Architecture",
        text: "Proper meta tags, structured data, sitemap generation, and semantic HTML. We build sites that Google understands.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Discovery",
        text: "We study your business, audience, and competitors to define the right approach.",
      },
      {
        step: "02",
        title: "Design",
        text: "Wireframes and high-fidelity mockups reviewed with your team before any code is written.",
      },
      {
        step: "03",
        title: "Development",
        text: "Clean, tested code built in sprints with regular demos and feedback loops.",
      },
      {
        step: "04",
        title: "Launch & Support",
        text: "Thorough QA, performance testing, deployment, and ongoing maintenance.",
      },
    ],
    techStack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
      "Vercel",
      "PostgreSQL",
      "Sanity CMS",
    ],
    faqs: [
      {
        q: "How much does website design in Sikkim cost?",
        a: "A business website from Waglogy starts around ₹25,000. The final cost depends on the number of pages, design requirements, content, and features such as bookings, payments, or a content editor. Share your requirements for an itemised quote. Ask us to separate the website build from domain, hosting, and ongoing maintenance costs.",
      },
      {
        q: "Can you build a website for a hotel, homestay, or tour business?",
        a: "Yes. We can plan a website around your rooms, tours, packages, photos, and booking enquiries. Live availability and online payments depend on the booking and payment services included in the agreed project scope.",
      },
      {
        q: "Which parts of Sikkim does Waglogy serve?",
        a: "All six districts: Gangtok, Mangan, Namchi, Gyalshing, Pakyong and Soreng. Our office is in Tadong, Gangtok. You do not need to visit us: we can discuss requirements, review designs and share progress by phone, WhatsApp and video call.",
      },
      {
        q: "How long does a website project take?",
        a: "We agree on a delivery schedule after reviewing your pages, content, and features. Booking systems, online stores, and custom integrations need more work than a simple business website. Having your text, photos, and feedback ready helps keep the project on schedule.",
      },
      {
        q: "Will my website appear on Google?",
        a: "We include technical SEO foundations such as descriptive page titles, a sitemap, and content that search engines can read. Google decides whether and where pages appear. Search visibility also depends on useful content, competition, and ongoing work; a website build does not guarantee a particular ranking.",
      },
      {
        q: "Do you work with WordPress or redesign existing websites?",
        a: "We can discuss WordPress, a custom build, or a redesign based on your requirements. For an existing website, we review its content and URLs so the migration plan can preserve useful pages and redirect any addresses that change.",
      },
      {
        q: "What about updates after launch?",
        a: "We offer ongoing maintenance and content support. The quote should make clear which updates your team can handle, what support is included, and which services have recurring charges.",
      },
    ],
    color: "primary",
  },
  "application-development": {
    num: "02",
    title: "Software & App Development",
    tagline: "Custom software and mobile apps.",
    description:
      "Waglogy is a software company in Gangtok, Sikkim. We build custom software, admin panels and mobile apps for Android and iOS, designed around how your business already works.",
    features: [
      {
        title: "Cross-Platform",
        text: "One codebase, two platforms. React Native lets us ship to iOS and Android simultaneously without sacrificing native feel.",
      },
      {
        title: "Offline-First",
        text: "Your app works even without internet. Changes are saved on the device and sync when the connection returns.",
      },
      {
        title: "Push Notifications",
        text: "Smart, segmented notifications that drive engagement without annoying users.",
      },
      {
        title: "Payment Integration",
        text: "UPI, cards, wallets — we integrate the payment methods your Indian customers actually use.",
      },
      {
        title: "App Store Optimization",
        text: "We handle the submission process, metadata optimization, and screenshot design for both stores.",
      },
      {
        title: "Backend & APIs",
        text: "Robust server infrastructure that scales with your user base. Real-time data sync, authentication, and file storage.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Research",
        text: "User interviews, competitor analysis, and feature prioritization.",
      },
      {
        step: "02",
        title: "Prototype",
        text: "Interactive prototypes tested with real users before development begins.",
      },
      {
        step: "03",
        title: "Build",
        text: "Agile development with bi-weekly builds you can test on your own device.",
      },
      {
        step: "04",
        title: "Ship",
        text: "App Store and Play Store submission, beta testing, and phased rollout.",
      },
    ],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Firebase",
      "PostgreSQL",
      "AWS",
      "Redux",
    ],
    faqs: [
      {
        q: "Is Waglogy a software company in Gangtok?",
        a: "Yes. Waglogy (Tech Waglogy LLP) is a software company with its office in Tadong, Gangtok. We build custom software, mobile apps, websites and AI tools for businesses across Sikkim and beyond.",
      },
      {
        q: "What kind of custom software do you build?",
        a: "Booking and enquiry systems, admin panels, internal tools, billing and record keeping, customer portals and mobile apps. If ready-made software already does the job well, we will tell you.",
      },
      {
        q: "Should I build native or cross-platform?",
        a: "For most businesses, cross-platform (React Native) is the right choice — one codebase serves both Android and iOS, so it usually costs less and ships faster than building two apps. We recommend native only when you need heavy device-specific features like AR or complex animations.",
      },
      {
        q: "How much does a mobile app cost?",
        a: "A simple app starts around ₹3-5L. A full-featured app with backend, payments, and admin panel is typically ₹8-15L. We provide detailed estimates after the discovery phase.",
      },
      {
        q: "Do you handle app store submissions?",
        a: "Yes. We manage the entire submission process for both Apple App Store and Google Play Store, including compliance, metadata, and screenshots.",
      },
    ],
    color: "primary",
  },
  "desktop-applications": {
    num: "03",
    title: "Desktop Applications / Softwares",
    tagline: "Custom desktop applications for complex workflows.",
    description:
      "Some workflows need more power than a browser can provide. We build desktop applications for Windows, macOS, and Linux that handle large datasets, complex operations, and offline-heavy use cases.",
    features: [
      {
        title: "Cross-Platform Desktop",
        text: "Electron-based applications that run on Windows, macOS, and Linux from a single codebase.",
      },
      {
        title: "Offline Capable",
        text: "Full functionality without internet. Local databases sync automatically when connectivity returns.",
      },
      {
        title: "Hardware Integration",
        text: "Connect to printers, scanners, barcode readers, and other peripherals your workflow depends on.",
      },
      {
        title: "Data Processing",
        text: "Handle large files and complex calculations locally — no upload-wait-download cycles.",
      },
      {
        title: "Auto Updates",
        text: "Silent background updates ensure users always run the latest version without manual intervention.",
      },
      {
        title: "Security",
        text: "Local data encryption, secure authentication, and role-based access control.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Workflow Audit",
        text: "We map your current process to identify what should be automated and what needs manual control.",
      },
      {
        step: "02",
        title: "Architecture",
        text: "System design that accounts for performance, data storage, and hardware constraints.",
      },
      {
        step: "03",
        title: "Development",
        text: "Iterative builds tested in your actual work environment with real data.",
      },
      {
        step: "04",
        title: "Deployment",
        text: "Installer creation, documentation, training, and ongoing support.",
      },
    ],
    techStack: [
      "Electron",
      "React",
      "TypeScript",
      "SQLite",
      "Node.js",
      "Python",
      "C++",
      "Rust",
    ],
    faqs: [
      {
        q: "Why not just build a web app?",
        a: "Desktop apps are better when you need offline access, hardware integration, heavy data processing, or when users work in low-connectivity environments.",
      },
      {
        q: "Can it work alongside our existing systems?",
        a: "Yes. We build integrations with your existing databases, ERPs, and tools so the desktop app fits into your workflow, not the other way around.",
      },
      {
        q: "How do updates work?",
        a: "We set up an auto-update system. Users get updates silently in the background — no manual downloads or IT involvement needed.",
      },
    ],
    color: "primary",
  },
  "ai-automation": {
    num: "04",
    title: "AI & Automation",
    tagline: "Streamlining operations with machine learning.",
    description:
      "We build practical AI solutions that save your team hours every week. Not buzzword-driven prototypes — working systems that automate repetitive tasks, surface insights from your data, and help you make better decisions.",
    features: [
      {
        title: "Intelligent Chatbots",
        text: "AI assistants trained on your business data that handle customer queries, book appointments, and qualify leads 24/7.",
      },
      {
        title: "Automated Workflows",
        text: "Connect your tools and automate multi-step processes. Lead comes in → CRM updated → email sent → task created.",
      },
      {
        title: "Data Analytics",
        text: "Turn raw data into dashboards and reports that surface trends, anomalies, and opportunities your team would miss.",
      },
      {
        title: "Document Processing",
        text: "Extract data from invoices, forms, and documents automatically. No more manual data entry.",
      },
      {
        title: "Predictive Models",
        text: "Forecast demand, predict churn, and optimize pricing using your historical data.",
      },
      {
        title: "Custom Integrations",
        text: "We connect AI capabilities to your existing systems — ERP, CRM, accounting, inventory.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Assessment",
        text: "We identify the highest-ROI automation opportunities in your business.",
      },
      {
        step: "02",
        title: "Data Preparation",
        text: "Clean, structure, and connect your data sources for AI readiness.",
      },
      {
        step: "03",
        title: "Build & Train",
        text: "Develop and fine-tune AI models on your specific business data.",
      },
      {
        step: "04",
        title: "Deploy & Monitor",
        text: "Launch with monitoring dashboards to track accuracy and ROI over time.",
      },
    ],
    techStack: [
      "Python",
      "TensorFlow",
      "OpenAI API",
      "LangChain",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    faqs: [
      {
        q: "Do I need a lot of data to use AI?",
        a: "Not always. Pre-trained models like GPT can be fine-tuned with relatively small datasets. For custom predictive models, we typically need 3-6 months of historical data.",
      },
      {
        q: "Will AI replace my employees?",
        a: "No — it frees them from repetitive tasks so they can focus on work that requires human judgment. Think of it as giving each employee a tireless assistant.",
      },
      {
        q: "How do you measure ROI?",
        a: "We track hours saved, error reduction, and revenue impact. We agree on what to measure before we build, so you can judge the result against your own numbers.",
      },
    ],
    color: "accent",
  },
  hosting: {
    num: "05",
    title: "Hosting",
    tagline: "Secure, managed cloud infrastructure.",
    description:
      "Your application is only as reliable as the infrastructure it runs on. We set up, manage, and monitor cloud hosting sized to your traffic, so you can focus on your business instead of servers.",
    features: [
      {
        title: "Careful Deployments",
        text: "Updates are built and tested before they go live, and planned to keep any interruption to a minimum.",
      },
      {
        title: "Room to Grow",
        text: "We size hosting to your real traffic and can add capacity, or automatic scaling where the project needs it.",
      },
      {
        title: "SSL & Security",
        text: "Free SSL certificates, DDoS protection, firewall configuration, and regular security audits.",
      },
      {
        title: "Daily Backups",
        text: "Automated daily backups, so your site and data can be restored if something goes wrong.",
      },
      {
        title: "CDN Distribution",
        text: "Content delivered from edge servers closest to your users. Faster load times across India and globally.",
      },
      {
        title: "Monitoring & Alerts",
        text: "Automated uptime checks that alert our team when your site has a problem.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Audit",
        text: "Review your current setup and identify performance bottlenecks and security gaps.",
      },
      {
        step: "02",
        title: "Architecture",
        text: "Design an infrastructure plan optimized for your traffic patterns and budget.",
      },
      {
        step: "03",
        title: "Migration",
        text: "Migration from your current host, tested before we switch visitors over.",
      },
      {
        step: "04",
        title: "Management",
        text: "Ongoing monitoring, updates, optimization, and support when something goes wrong.",
      },
    ],
    techStack: [
      "AWS",
      "Vercel",
      "Docker",
      "Nginx",
      "Cloudflare",
      "GitHub Actions",
      "Terraform",
      "Grafana",
    ],
    faqs: [
      {
        q: "Can you migrate my existing site?",
        a: "Yes. We handle the migration and test the new setup before switching over, to keep any downtime as short as possible.",
      },
      {
        q: "What's the uptime guarantee?",
        a: "We target 99.9% uptime. Actual uptime also depends on the hosting provider and setup you choose, and any formal commitment is written into your agreement.",
      },
      {
        q: "How much does hosting cost?",
        a: "Depends on traffic and complexity. Simple sites start at ₹2,000/month. High-traffic applications with databases are typically ₹5,000-₹20,000/month.",
      },
    ],
    color: "primary",
  },
  "personalized-mail-address": {
    num: "06",
    title: "Personalized Mail Address",
    tagline: "Enterprise-grade custom email solutions.",
    description:
      "Stop using Gmail for business. A custom email address (you@yourcompany.com) builds trust with customers and looks professional. We set up everything — domain verification, spam protection, and team inboxes.",
    features: [
      {
        title: "Custom Domain Email",
        text: "Professional addresses like hello@yourcompany.com. Works with Gmail, Outlook, or any email client.",
      },
      {
        title: "Team Inboxes",
        text: "Shared inboxes for sales@, support@, and info@ so no customer email gets missed.",
      },
      {
        title: "Spam Protection",
        text: "SPF, DKIM, and DMARC configuration to keep your emails out of spam folders and block phishing attempts.",
      },
      {
        title: "Email Forwarding",
        text: "Route emails to the right team members automatically based on rules you define.",
      },
      {
        title: "Calendar & Contacts",
        text: "Integrated calendar and shared contacts for your team. Book meetings, share availability.",
      },
      {
        title: "Migration Support",
        text: "We move your existing emails, contacts, and calendars, then check the result with you before closing the old account.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Domain Setup",
        text: "Configure DNS records and verify domain ownership.",
      },
      {
        step: "02",
        title: "Account Creation",
        text: "Set up individual and shared mailboxes for your team.",
      },
      {
        step: "03",
        title: "Security Config",
        text: "SPF, DKIM, DMARC, and 2FA to protect your accounts.",
      },
      {
        step: "04",
        title: "Migration & Training",
        text: "Move existing emails over and train your team on the new setup.",
      },
    ],
    techStack: [
      "Google Workspace",
      "Microsoft 365",
      "Zoho Mail",
      "Cloudflare",
      "DNS Management",
    ],
    faqs: [
      {
        q: "Can I keep my existing emails?",
        a: "Yes. We migrate your existing emails, contacts, and calendars to the new system and check them with you before the old account is closed.",
      },
      {
        q: "How many email addresses can I have?",
        a: "As many as you need. Limits on aliases and shared inboxes depend on the email provider and plan, and we help you choose one that fits.",
      },
      {
        q: "Will my emails end up in spam?",
        a: "Proper setup makes that much less likely. We configure SPF, DKIM, and DMARC records, which help email providers confirm your messages are genuine. No provider can promise that every email reaches the inbox.",
      },
    ],
    color: "primary",
  },
  consultancy: {
    num: "07",
    title: "Consultancy",
    tagline: "Strategic technical direction and auditing.",
    description:
      "Not sure what you need? We help businesses make informed technology decisions — from choosing the right stack to auditing existing systems and planning digital transformation. No sales pitch, just honest technical advice.",
    features: [
      {
        title: "Technical Audit",
        text: "Deep review of your codebase, infrastructure, and architecture. We identify bottlenecks, security risks, and scalability concerns.",
      },
      {
        title: "Technology Selection",
        text: "Framework, database, hosting, and tool recommendations based on your constraints — not our preferences.",
      },
      {
        title: "Architecture Planning",
        text: "System design for new projects or restructuring existing ones. We plan for where you'll be in 2 years, not just today.",
      },
      {
        title: "Cost Optimization",
        text: "Review your cloud spending, SaaS subscriptions, and vendor contracts. You get a list of what to cut, keep, or renegotiate.",
      },
      {
        title: "Team Assessment",
        text: "Evaluate your engineering team's strengths and gaps. Get recommendations for hiring, training, or restructuring.",
      },
      {
        title: "Digital Strategy",
        text: "Roadmap for digital transformation that aligns with your business goals and budget.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Understand",
        text: "We listen. Deep dive into your business, challenges, and goals.",
      },
      {
        step: "02",
        title: "Analyze",
        text: "Review existing systems, processes, and spend.",
      },
      {
        step: "03",
        title: "Recommend",
        text: "Detailed report with prioritized, actionable recommendations.",
      },
      {
        step: "04",
        title: "Support",
        text: "We stay available for implementation guidance and follow-up questions.",
      },
    ],
    techStack: [],
    faqs: [
      {
        q: "Do I need a consultancy session before starting a project?",
        a: "Not necessarily. But if you're unsure about the right approach, a 2-3 hour discovery session can save you months of going in the wrong direction.",
      },
      {
        q: "How much does a consultancy engagement cost?",
        a: "Discovery sessions start at ₹5,000. Full technical audits are typically ₹25,000-₹75,000 depending on scope. The savings usually pay for the audit many times over.",
      },
      {
        q: "Can you consult without building?",
        a: "Absolutely. Many clients use us purely for strategy and auditing, then have their internal team execute. No pressure to use our development services.",
      },
    ],
    color: "accent",
  },
  "ui-ux": {
    num: "08",
    title: "UI / UX",
    tagline: "Psychologically driven interface design.",
    description:
      "Good design isn't about making things pretty — it's about making them work. We use behavioral psychology, user research, and data to design interfaces that guide users toward the actions that matter for your business.",
    features: [
      {
        title: "User Research",
        text: "Interviews, surveys, and analytics review to understand how your users actually think and behave.",
      },
      {
        title: "Wireframing",
        text: "Low-fidelity layouts that validate information architecture and user flows before visual design begins.",
      },
      {
        title: "Visual Design",
        text: "High-fidelity mockups with your brand identity, typography, color system, and component library.",
      },
      {
        title: "Prototyping",
        text: "Interactive prototypes that look and feel like the real product. Test with users before writing code.",
      },
      {
        title: "Design System",
        text: "Reusable component library with guidelines that keep your product visually consistent as it grows.",
      },
      {
        title: "Usability Testing",
        text: "Real users testing real tasks. We identify friction points and iterate until the experience is smooth.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Research",
        text: "User interviews, competitor analysis, and analytics review.",
      },
      {
        step: "02",
        title: "Wireframe",
        text: "Structure and flow validated before any visual design work.",
      },
      {
        step: "03",
        title: "Design",
        text: "High-fidelity mockups with multiple review rounds.",
      },
      {
        step: "04",
        title: "Handoff",
        text: "Developer-ready specs with assets, spacing, and interaction notes.",
      },
    ],
    techStack: [
      "Figma",
      "Framer",
      "Adobe XD",
      "Maze",
      "Hotjar",
      "Lottie",
    ],
    faqs: [
      {
        q: "Can you redesign an existing product?",
        a: "Yes. We audit your current design, identify UX issues through data and testing, and redesign with measurable improvements.",
      },
      {
        q: "Do you only do design, or development too?",
        a: "Both. We can hand off designs to your dev team, or we can build what we design. Either way, we ensure pixel-perfect implementation.",
      },
      {
        q: "How do you measure design success?",
        a: "Through metrics: conversion rates, task completion rates, time-on-task, and user satisfaction scores. Design should move numbers, not just look good.",
      },
    ],
    color: "primary",
  },
};

// For the "Other Services" section
const allServices = [
  { slug: "web-development", title: "Web Development", num: "01" },
  { slug: "application-development", title: "Software & App Development", num: "02" },
  { slug: "desktop-applications", title: "Desktop Applications / Softwares", num: "03" },
  { slug: "ai-automation", title: "AI & Automation", num: "04" },
  { slug: "hosting", title: "Hosting", num: "05" },
  { slug: "personalized-mail-address", title: "Personalized Mail Address", num: "06" },
  { slug: "consultancy", title: "Consultancy", num: "07" },
  { slug: "ui-ux", title: "UI / UX", num: "08" },
];

// Search titles and descriptions: what people in Sikkim type, not internal names.
const serviceMeta: Record<string, { title: string; description: string }> = {
  "web-development": {
    title: "Website Design in Gangtok, Sikkim — Web Design Company",
    description:
      "Website design company in Gangtok, Sikkim. Business websites, hotel and homestay booking sites and online stores, for clients in Gangtok, Namchi, Pelling, Mangan and beyond.",
  },
  "application-development": {
    title: "Software & App Development Company in Gangtok, Sikkim",
    description:
      "Waglogy is a software company in Gangtok, Sikkim. We build custom software, admin panels and Android and iOS apps for local businesses and startups.",
  },
  "desktop-applications": {
    title: "Custom Desktop Software Development in Sikkim",
    description:
      "Custom desktop software for Windows, macOS and Linux. Offline-ready tools for billing, records and daily operations, built by Waglogy in Sikkim.",
  },
  "ai-automation": {
    title: "AI Chatbots & Automation in Sikkim",
    description:
      "AI chatbots, WhatsApp assistants and workflow automation for businesses in Sikkim. Waglogy builds practical AI systems that cut repetitive work.",
  },
  hosting: {
    title: "Website Hosting & Cloud Services in Sikkim",
    description:
      "Managed website hosting for businesses in Sikkim: setup, SSL, backups, monitoring and migration, looked after by Waglogy's team in Gangtok.",
  },
  "personalized-mail-address": {
    title: "Business Email on Your Own Domain in Sikkim",
    description:
      "Get a professional email address on your own domain. Waglogy sets up mailboxes, spam protection and migration for businesses across Sikkim.",
  },
  consultancy: {
    title: "IT & Software Consulting in Sikkim",
    description:
      "Independent technology advice for businesses in Sikkim: technical audits, software selection, architecture planning and cost reviews from Waglogy.",
  },
  "ui-ux": {
    title: "UI/UX Design for Websites & Apps in Sikkim",
    description:
      "UI/UX design for websites, apps and software: user research, wireframes, prototypes and interface design from Waglogy's team in Sikkim.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = Object.hasOwn(servicesData, slug) ? servicesData[slug] : undefined;

  if (!service) {
    notFound();
  }

  const { title, description } = serviceMeta[slug] ?? {
    title: service.title,
    description: service.description,
  };
  const canonical = `${siteConfig.url}/services/${slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      ...sharedOpenGraph,
      title,
      description,
      url: canonical,
    },
  };
}

// Shown on the software page; each links to its full case study.
const softwareExamples = [
  {
    name: "Bespoke Sikkim",
    href: "/projects/bespoke-sikkim",
    text: "A travel agency website with one admin system for packages, enquiries, bookings, reviews and billing.",
  },
  {
    name: "Himato",
    href: "/projects/himato-ai-powered-travel-planner-for-sikkim",
    text: "An AI travel planner that creates day-by-day Sikkim itineraries that agents can share with a link.",
  },
  {
    name: "Rhoddo",
    href: "/projects/event-technology-platform",
    text: "An event platform for Sikkim, with a website and a mobile app in development.",
  },
  {
    name: "Jewel Himalayan Heights",
    href: "/projects/jewel-himalayan-heights",
    text: "A hotel website with an admin panel for rooms, pricing, menus and tour packages.",
  },
];

// Article categories (from the CMS) that support each service page.
const guideCategories: Record<string, string[]> = {
  "web-development": ["Websites & Design", "UX & Design", "Business & Technology"],
  "application-development": ["Software & Apps"],
  "desktop-applications": ["Software & Apps"],
  "ai-automation": ["AI & Automation"],
  hosting: ["Cloud & Email"],
  "personalized-mail-address": ["Cloud & Email"],
  consultancy: ["Software & Apps"],
  "ui-ux": ["UX & Design", "Websites & Design"],
};

// The sitemap uses generateStaticParams so its URLs match these service pages.
const SERVICE_SLUGS = Object.keys(servicesData);

// Pre-render every known service page as static HTML (best for SEO + AI crawlers).
export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = Object.hasOwn(servicesData, slug) ? servicesData[slug] : undefined;

  if (!service) notFound();

  const otherServices = allServices.filter((s) => s.slug !== slug);
  // Descriptive page heading ("Hosting" alone tells a searcher very little).
  const heading =
    slug === "web-development" ? service.title : serviceMeta[slug]?.title ?? service.title;
  const accentColor = service.color === "accent" ? "accent" : "primary";

  const schema = [
    serviceSchema({ name: heading, description: service.description, slug }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: heading, path: `/services/${slug}` },
    ]),
    ...(service.faqs?.length
      ? [faqPageSchema(service.faqs.map((f) => ({ question: f.q, answer: f.a })))]
      : []),
  ];

  return (
    <>
      <JsonLdScript schema={schema} />
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="w-full bg-white dark:bg-neutral-600 py-16 md:py-24 border-b border-neutral-50 dark:border-neutral-500">
          <div className="max-w-7xl mx-auto px-6">
            <Link
              href="/#services"
              className="text-sm font-bold text-neutral-200 dark:text-neutral-200 hover:text-primary-200 transition-colors mb-6 inline-flex items-center gap-2"
            >
              ← Back to Services
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <span
                className={`text-sm font-black ${accentColor === "accent" ? "text-accent-200" : "text-primary-200"}`}
              >
                {service.num}
              </span>
              <div
                className={`h-px flex-1 max-w-[60px] ${accentColor === "accent" ? "bg-accent-200/30" : "bg-primary-200/30"}`}
              />
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-neutral-600 dark:text-white tracking-tight mb-4">
              {heading}
            </h1>
            <p className="text-lg md:text-xl text-neutral-300 dark:text-neutral-100 font-medium max-w-3xl leading-relaxed">
              {service.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/start-project"
                className={`inline-flex items-center px-8 py-4 text-base font-bold text-white rounded-full transition-colors ${
                  accentColor === "accent"
                    ? "bg-accent-200 hover:bg-accent-300"
                    : "bg-primary-200 hover:bg-primary-300"
                }`}
              >
                {slug === "web-development" ? "Discuss your website →" : "Discuss your project →"}
              </Link>
              {slug === "web-development" && <a href="#website-work" className="inline-flex items-center px-6 py-4 font-bold text-primary-200 dark:text-primary-100 border border-primary-200 rounded-full hover:bg-primary-50 dark:hover:bg-neutral-500">Explore our work ↓</a>}
            </div>
          </div>
        </section>

        {slug === "web-development" && <WebsiteProof />}

        {/* Packages (shown for services that define them, e.g. website development) */}
        {service.packages && service.packages.length > 0 && (
          <section className="w-full bg-white dark:bg-neutral-600 py-14 md:py-20 border-b border-neutral-50 dark:border-neutral-500">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-3">
                Website Packages
              </h2>
              <p className="text-base text-neutral-300 dark:text-neutral-100 font-medium max-w-3xl mb-10">
                Straightforward options for Sikkim businesses. Every project is quoted to fit your
                goals — tell us what you need and we&apos;ll recommend the right fit.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {service.packages.map((pkg) => (
                  <div
                    key={pkg.name}
                    className="flex flex-col bg-neutral-50 dark:bg-neutral-500 rounded-xl p-6 border border-neutral-100 dark:border-neutral-500"
                  >
                    <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-neutral-300 dark:text-neutral-100 font-medium leading-relaxed mb-4">
                      {pkg.summary}
                    </p>
                    <ul className="space-y-2 mb-5 flex-1">
                      {pkg.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-neutral-500 dark:text-neutral-100 font-medium"
                        >
                          <span className="text-primary-200 mt-0.5 shrink-0" aria-hidden>✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/start-project" className="inline-flex justify-center rounded-full bg-primary-200 px-5 py-3 text-sm font-bold text-white hover:bg-primary-300 mb-5">Discuss this package →</Link>
                    <p className="text-xs font-bold text-neutral-200 dark:text-neutral-200 mt-auto pt-4 border-t border-neutral-100 dark:border-neutral-600">
                      {pkg.note}
                    </p>
                  </div>
                ))}
              </div>
              {/* Enquiry + WhatsApp CTAs. The WhatsApp link uses the api.whatsapp.com
                  URL, which EnquiryTracking recognises and reports as a lead touch. */}
              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link
                  href="/start-project"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-primary-200 hover:bg-primary-300 rounded-full transition-colors"
                >
                  Start your enquiry →
                </Link>
                <a
                  href={siteConfig.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-primary-200 dark:text-primary-100 border-2 border-primary-200 hover:bg-primary-50 dark:hover:bg-neutral-500 rounded-full transition-colors"
                >
                  Chat on WhatsApp
                </a>
                <Link
                  href="/projects"
                  className="text-sm font-bold text-neutral-300 dark:text-neutral-100 hover:text-primary-200 transition-colors sm:ml-2"
                >
                  See recent work →
                </Link>
              </div>
            </div>
          </section>
        )}

        {slug === "web-development" && (
          <section className="w-full bg-white dark:bg-neutral-600 py-14 md:py-20 border-b border-neutral-50 dark:border-neutral-500">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-4">
                Plan a website around your customers
              </h2>
              <p className="text-base text-neutral-300 dark:text-neutral-100 leading-relaxed max-w-3xl mb-8">
                A visitor should be able to understand your services, see your work, and
                contact you easily. For a Sikkim travel business, that might mean tour
                itineraries and booking enquiries. For a local service business, it
                might mean a clear service list, location details, and a call button.
                We agree on those priorities before designing your pages.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-3">
                    What to share for a website quote
                  </h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-300 dark:text-neutral-100 leading-relaxed">
                    <li>Your business, customers, and the services or products you offer.</li>
                    <li>The pages and features you need, including bookings or payments.</li>
                    <li>Your existing website, logo, photos, and available content.</li>
                    <li>Your budget range, target launch date, and support needs.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-3">
                    Explore our work before you decide
                  </h3>
                  <p className="text-sm text-neutral-300 dark:text-neutral-100 leading-relaxed mb-4">
                    Browse Waglogy&apos;s projects to discuss the design and functionality
                    relevant to your business. We can use those examples to shape your brief.
                  </p>
                  <Link href="/projects" className="font-bold text-primary-200 dark:text-primary-100 hover:underline">
                    Explore website and software projects →
                  </Link>
                  <p className="text-sm text-neutral-300 dark:text-neutral-100 leading-relaxed mt-5">
                    Need customer accounts, internal workflows, or a custom platform?
                    {" "}<Link href="/services/application-development" className="font-bold text-primary-200 dark:text-primary-100 hover:underline">
                      Explore application development
                    </Link>{" "}alongside your website requirements.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {slug === "web-development" && (
          <section className="bg-primary-50 dark:bg-neutral-500 py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
              <div><p className="text-sm font-bold text-primary-200 dark:text-primary-100 mb-3">A clear scope before you commit</p><h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-4">Know what you&apos;re paying for.</h2><p className="text-neutral-300 dark:text-neutral-100 leading-relaxed">Pages, content, booking features, payments and integrations all affect your quote. Share your requirements so we can discuss the right scope and delivery schedule.</p><Link href="/start-project" className="inline-flex mt-6 rounded-full bg-primary-200 px-6 py-3 font-bold text-white hover:bg-primary-300">Request an itemised quote →</Link></div>
              <div className="rounded-2xl bg-white dark:bg-neutral-600 border border-neutral-100 dark:border-neutral-500 p-7"><h3 className="text-lg font-black text-neutral-600 dark:text-white mb-4">What to clarify in your proposal</h3><ul className="space-y-4 text-neutral-300 dark:text-neutral-100"><li>✓ Website build, content and agreed features</li><li>✓ Domain, hosting and any third-party subscriptions</li><li>✓ Ownership, access and content-editing options</li><li>✓ Launch support, maintenance and recurring charges</li></ul><p className="mt-5 text-sm text-neutral-300 dark:text-neutral-100">Need ongoing updates? Discuss maintenance and content support alongside your website.</p></div>
            </div>
          </section>
        )}

        {slug === "web-development" && (
          <section className="w-full bg-white dark:bg-neutral-600 py-14 md:py-20 border-b border-neutral-50 dark:border-neutral-500">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-4">
                Website design across all six districts of Sikkim
              </h2>
              <p className="text-base text-neutral-300 dark:text-neutral-100 leading-relaxed max-w-3xl mb-8">
                Our office is in Tadong, Gangtok, and we work with businesses throughout the
                state by phone, WhatsApp and video call. Run a hotel or homestay? See{" "}
                <Link href="/hospitality" className="font-bold text-primary-200 dark:text-primary-100 hover:underline">
                  hotel and homestay websites in Sikkim
                </Link>
                .
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
                {SIKKIM_DISTRICTS.map((d) => (
                  <li key={d.name} className="border-t border-neutral-100 dark:border-neutral-500 py-5">
                    <h3 className="text-base font-black text-neutral-600 dark:text-white">{d.name} district</h3>
                    <p className="mt-1 text-sm text-neutral-300 dark:text-neutral-100">{d.places.join(", ")}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {slug === "application-development" && (
          <section className="w-full bg-white dark:bg-neutral-600 py-14 md:py-20 border-b border-neutral-50 dark:border-neutral-500">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-4">
                Software we have built in Sikkim
              </h2>
              <p className="text-base text-neutral-300 dark:text-neutral-100 leading-relaxed max-w-3xl mb-8">
                Custom software makes sense when registers, spreadsheets and WhatsApp messages
                are slowing your team down. These are real systems we built for clients.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                {softwareExamples.map((e) => (
                  <li key={e.href} className="border-t border-neutral-100 dark:border-neutral-500 py-6">
                    <Link href={e.href} className="text-lg font-black text-neutral-600 dark:text-white hover:text-primary-200 dark:hover:text-primary-100 transition-colors">
                      {e.name}
                    </Link>
                    <p className="mt-2 text-sm text-neutral-300 dark:text-neutral-100 leading-relaxed">{e.text}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-base text-neutral-300 dark:text-neutral-100">
                Only need a website?{" "}
                <Link href="/services/web-development" className="font-bold text-primary-200 dark:text-primary-100 hover:underline">
                  See website design in Gangtok and across Sikkim
                </Link>
                .
              </p>
            </div>
          </section>
        )}

        {/* What's Included */}
        <section className="w-full bg-neutral-50 dark:bg-neutral-500 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-10">
              What&apos;s Included
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-white dark:bg-neutral-600 rounded-xl p-6 border border-neutral-100 dark:border-neutral-500"
                >
                  <h3 className="text-base font-black text-neutral-600 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-neutral-300 dark:text-neutral-100 font-medium leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="w-full bg-white dark:bg-neutral-600 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-10">
              Our Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.process.map((step, i) => (
                <div key={step.step} className="relative">
                  {/* Connector line */}
                  {i < service.process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-neutral-100 dark:bg-neutral-500 -translate-x-1/2" />
                  )}
                  <span
                    className={`text-3xl font-black mb-3 block ${
                      accentColor === "accent"
                        ? "text-accent-200/20"
                        : "text-primary-200/20"
                    }`}
                  >
                    {step.step}
                  </span>
                  <h3 className="text-lg font-black text-neutral-600 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-neutral-300 dark:text-neutral-100 font-medium leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        {service.techStack.length > 0 && (
          <section className="w-full bg-neutral-50 dark:bg-neutral-500 py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-6">
                Tech We Use
              </h2>
              <div className="flex flex-wrap gap-3">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2.5 text-sm font-bold text-neutral-500 dark:text-white bg-white dark:bg-neutral-600 rounded-lg border border-neutral-100 dark:border-neutral-500"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        <section className="w-full bg-white dark:bg-neutral-600 py-14 md:py-20">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-10">
              Frequently Asked Questions
            </h2>
            <div className="space-y-0">
              {service.faqs.map((faq, i) => (
                <div
                  key={i}
                  className="border-t border-neutral-50 dark:border-neutral-500 last:border-b py-6"
                >
                  <h3 className="text-base font-black text-neutral-600 dark:text-white mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-neutral-300 dark:text-neutral-100 font-medium leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <RelatedGuides categories={guideCategories[slug] ?? []} heading="Guides to help you decide" />

        {/* Other Services */}
        <section className="w-full bg-neutral-50 dark:bg-neutral-500 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-black text-neutral-600 dark:text-white mb-8">
              Other Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex items-center gap-4 bg-white dark:bg-neutral-600 rounded-xl p-5 border border-neutral-100 dark:border-neutral-500 hover:border-primary-200/50 transition-all hover:-translate-y-0.5 duration-300"
                >
                  <span className="text-xs font-black text-primary-200 shrink-0">
                    {s.num}
                  </span>
                  <span className="text-sm font-black text-neutral-600 dark:text-white group-hover:text-primary-200 transition-colors">
                    {s.title}
                  </span>
                  <span className="ml-auto text-neutral-200 group-hover:text-primary-200 group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full bg-primary-600 py-14 md:py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
              Ready to get started?
            </h2>
            {/* TODO(owner): The homepage contact copy promises a response within
                24 hours; this says 48. Confirm the correct turnaround and make
                both pages consistent. Left as-is (not invented) pending confirmation. */}
            <p className="text-primary-100 font-medium mb-8 max-w-xl mx-auto">
              Share your business, the website you need, and your target launch date.
              Let&apos;s discuss the right scope and next steps.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/start-project"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-primary-600 bg-white rounded-full hover:bg-primary-200 hover:text-white transition-colors"
              >
                Get in Touch →
              </Link>
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white border-2 border-white/60 hover:bg-white/10 rounded-full transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
