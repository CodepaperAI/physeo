/**
 * Renders one or more JSON-LD blocks as <script type="application/ld+json"> tags.
 * Server-component safe — never imports React state.
 *
 * Usage:
 *   <SchemaScript schemas={[organizationSchema(), localBusinessSchema(loc)]} />
 */
type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

interface SchemaScriptProps {
  /** One JSON-LD object or an array of them. Undefined entries are skipped. */
  schemas: (JsonLdValue | undefined)[] | JsonLdValue;
  /** Optional id attribute for the first script tag (debugging). */
  id?: string;
}

export default function SchemaScript({ schemas, id }: SchemaScriptProps) {
  const list = Array.isArray(schemas) ? schemas : [schemas];
  return (
    <>
      {list
        .filter((s): s is Exclude<JsonLdValue, undefined> => s !== undefined && s !== null)
        .map((s, i) => (
          <script
            key={i}
            id={i === 0 && id ? id : undefined}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
          />
        ))}
    </>
  );
}
