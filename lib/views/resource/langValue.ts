/**
 * Shared shape for language-tagged literal editing in
 * `PropertyField` (`as: "lang"`) and any composer that surfaces
 * `xsd:string` values with an associated BCP-47 language tag.
 *
 * The display side (`PropertyDisplay`, `Rdfa`) already accepts
 * `{ value, lang }` pairs out of `normalizeValues`; this type is
 * its editable mirror.
 */
export interface LangValue {
  /** The literal string. */
  value: string;
  /** Optional BCP-47 language tag (`en`, `en-GB`, `de`, …). */
  lang?: string;
}

/** Default short-list rendered by the language `Select` widget. */
export const COMMON_LANGUAGES: { code: string; label: string }[] = [
  { code: "", label: "—" },
  { code: "en", label: "English (en)" },
  { code: "en-US", label: "English – US (en-US)" },
  { code: "en-GB", label: "English – UK (en-GB)" },
  { code: "es", label: "Español (es)" },
  { code: "fr", label: "Français (fr)" },
  { code: "de", label: "Deutsch (de)" },
  { code: "it", label: "Italiano (it)" },
  { code: "pt", label: "Português (pt)" },
  { code: "ja", label: "日本語 (ja)" },
  { code: "zh", label: "中文 (zh)" },
  { code: "ru", label: "Русский (ru)" },
  { code: "ko", label: "한국어 (ko)" },
  { code: "ar", label: "العربية (ar)" },
];

/** Coerce arbitrary input into a stable `LangValue[]`. */
export function toLangValues(
  v: string | string[] | LangValue | LangValue[] | boolean | undefined,
): LangValue[] {
  if (v === undefined || v === null) return [];
  if (Array.isArray(v)) {
    return v.map((entry) =>
      typeof entry === "string" ? { value: entry } : { value: entry.value ?? "", lang: entry.lang },
    );
  }
  if (typeof v === "string") return v === "" ? [] : [{ value: v }];
  if (typeof v === "boolean") return [{ value: String(v) }];
  return [{ value: v.value ?? "", lang: v.lang }];
}
