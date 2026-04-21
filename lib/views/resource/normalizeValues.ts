/**
 * Normalize an `@sdl/rdf` value (rdflib Literal / NamedNode / array
 * thereof / plain JS) into the array form expected by the renderer.
 *
 * - `null` / `undefined` / `""` → `[]`
 * - non-array → wrapped in a single-element array
 */
export interface NormalizedValue {
  /** Display text. */
  text: string;
  /** RDFa `resource=` IRI when the value is a URI reference. */
  resource?: string;
  /** RDFa `lang=` / `xml:lang` for language-tagged literals. */
  lang?: string;
  /** RDFa `datatype=` IRI for typed literals. */
  datatype?: string;
}

interface RdflibLikeLiteral {
  termType?: string;
  value?: string;
  language?: string;
  datatype?: { value?: string };
}

interface RdflibLikeNode {
  termType?: string;
  value?: string;
}

function isLiteralLike(v: unknown): v is RdflibLikeLiteral {
  return typeof v === "object" && v !== null && "termType" in v && (v as RdflibLikeLiteral).termType === "Literal";
}

function isNamedNodeLike(v: unknown): v is RdflibLikeNode {
  if (typeof v !== "object" || v === null || !("termType" in v)) return false;
  const t = (v as RdflibLikeNode).termType;
  return t === "NamedNode" || t === "BlankNode";
}

function normalizeOne(v: unknown): NormalizedValue | null {
  if (v == null) return null;
  if (typeof v === "string") {
    if (v === "") return null;
    return { text: v };
  }
  if (typeof v === "number" || typeof v === "boolean") {
    return { text: String(v) };
  }
  if (isLiteralLike(v)) {
    if (!v.value) return null;
    const out: NormalizedValue = { text: v.value };
    if (v.language) out.lang = v.language;
    if (v.datatype?.value) out.datatype = v.datatype.value;
    return out;
  }
  if (isNamedNodeLike(v)) {
    if (!v.value) return null;
    return { text: v.value, resource: v.value };
  }
  // Generic object — fall back to JSON
  try {
    return { text: JSON.stringify(v) };
  } catch {
    return { text: String(v) };
  }
}

export function normalizeValues(value: unknown): NormalizedValue[] {
  if (value == null) return [];
  if (Array.isArray(value)) {
    return value.map(normalizeOne).filter((v): v is NormalizedValue => v !== null);
  }
  const one = normalizeOne(value);
  return one ? [one] : [];
}
