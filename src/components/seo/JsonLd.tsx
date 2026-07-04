import {
  organizationSchema,
  websiteSchema,
  faqPageSchema,
} from "@/lib/seo/schema";
import { homepageFaqs } from "@/lib/seo/faqs";

/**
 * Global structured data injected site-wide (via the root layout):
 * - Organization + ProfessionalService (the Waglogy brand entity)
 * - WebSite (with SearchAction)
 * - FAQPage (mirrors the visible homepage FAQ — quotable by AI answer engines)
 */
export default function JsonLd() {
  const graph = [organizationSchema(), websiteSchema(), faqPageSchema(homepageFaqs)];

  return (
    <>
      {graph.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
