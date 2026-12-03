import { organizationSchema, websiteSchema } from "@/lib/seo/schema";

/**
 * Global structured data injected site-wide (via the root layout):
 * - Organization + ProfessionalService (the Waglogy brand entity)
 * - WebSite (with SearchAction)
 *
 * FAQPage is emitted per page, only where those questions are visible.
 */
export default function JsonLd() {
  const graph = [organizationSchema(), websiteSchema()];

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
