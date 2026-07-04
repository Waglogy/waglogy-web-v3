/**
 * Homepage FAQ data — single source of truth.
 *
 * Rendered visibly in the FAQ section AND emitted as FAQPage JSON-LD, so the
 * structured data always matches on-page content (Google requirement) while
 * giving AI answer engines clean, quotable Q&A pairs (GEO).
 *
 * The first entries are entity/definition answers that directly resolve the
 * questions AI engines ask about a company ("What does X do? Who do they help?").
 */
export interface FAQ {
  question: string;
  answer: string;
}

export const homepageFaqs: FAQ[] = [
  {
    question: "What does Waglogy do?",
    answer:
      "Waglogy is an AI-first software development company that builds custom software, web and mobile applications, AI chatbots, AI agents, and business workflow automation. We help businesses turn ideas into scalable digital products that improve operations and reduce manual work.",
  },
  {
    question: "Who does Waglogy help?",
    answer:
      "Waglogy works with startups, small and medium businesses, enterprises, and local businesses — from first-time founders launching an MVP to established companies modernizing legacy systems. Based in Gangtok, Sikkim, we deliver software to clients across India and worldwide.",
  },
  {
    question: "What is AI automation for businesses?",
    answer:
      "AI automation uses artificial intelligence — such as language models, AI agents, and machine learning — to complete repetitive business tasks automatically. Waglogy builds AI automation systems like chatbots, document processing, data extraction, and workflow automation that cut manual effort, reduce errors, and let teams focus on higher-value work.",
  },
  {
    question: "When should a company build custom software?",
    answer:
      "A company should build custom software when off-the-shelf tools can't match its workflows, when manual processes are slowing growth, or when it needs to scale, integrate systems, or add AI. Waglogy helps evaluate the decision and builds tailored applications that fit the exact way a business operates.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Most projects take 2–8 weeks depending on complexity. A landing page might take 1–2 weeks, while a full SaaS product could take 6–8 weeks. We'll give you a clear timeline before we start.",
  },
  {
    question: "How much does it cost to build a website or app?",
    answer:
      "Every project is different. A business website typically starts around ₹25,000, while custom software and AI solutions are scoped individually. We'll provide a transparent quote after understanding your requirements — no hidden fees.",
  },
  {
    question: "Do you work with startups or only established businesses?",
    answer:
      "Both. We've helped first-time founders launch their MVP and worked with established companies to modernize their systems. If you have a clear problem to solve, we can help.",
  },
  {
    question: "Will I communicate directly with the developers?",
    answer:
      "Yes — always. There are no account managers or middlemen at Waglogy. You'll work directly with the engineers and designers building your product.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Absolutely. We don't disappear after deployment. We offer ongoing maintenance, performance monitoring, feature updates, and AI improvements. Most of our clients stay with us long-term.",
  },
  {
    question: "Can you integrate AI into my existing product?",
    answer:
      "Yes. We can add AI-powered features like chatbots, document processing, smart automation, and predictive analytics to your existing software — without rebuilding everything from scratch.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We primarily work with React, Next.js, Node.js, PostgreSQL, MongoDB, AWS, and OpenAI. But we choose the stack based on what your project actually needs — not what's trending.",
  },
  {
    question: "Do you outsource any work?",
    answer:
      "Never. Every line of code is written by our in-house team. No freelancers, no outsourcing, no offshore handoffs. 100% built by the people you meet.",
  },
];
