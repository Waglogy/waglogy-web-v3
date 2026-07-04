/**
 * Injects one or more JSON-LD blocks. Use on any page/component with schema
 * objects from `@/lib/seo/schema` (e.g. breadcrumbs, Service, BlogPosting).
 */
export default function JsonLdScript({
  schema,
}: {
  schema: Record<string, unknown> | Record<string, unknown>[];
}) {
  const items = Array.isArray(schema) ? schema : [schema];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
