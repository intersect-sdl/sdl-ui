import { describe, it, expect } from "vitest";

import { COMMON_LANGUAGES, toLangValues } from "$lib/views/resource/langValue";

describe("langValue", () => {
  it("returns [] for undefined / empty string", () => {
    expect(toLangValues(undefined)).toEqual([]);
    expect(toLangValues("")).toEqual([]);
  });

  it("wraps a bare string into a single LangValue without lang tag", () => {
    expect(toLangValues("Hello")).toEqual([{ value: "Hello" }]);
  });

  it("preserves explicit LangValue shape", () => {
    expect(toLangValues({ value: "Bonjour", lang: "fr" })).toEqual([
      { value: "Bonjour", lang: "fr" },
    ]);
  });

  it("normalises arrays of strings and LangValues", () => {
    expect(toLangValues(["a", { value: "b", lang: "de" }])).toEqual([
      { value: "a" },
      { value: "b", lang: "de" },
    ]);
  });

  it("coerces booleans to string LangValues", () => {
    expect(toLangValues(true)).toEqual([{ value: "true" }]);
  });

  it("ships an empty placeholder option in the common-languages list", () => {
    expect(COMMON_LANGUAGES[0]).toEqual({ code: "", label: "—" });
    expect(COMMON_LANGUAGES.some((l) => l.code === "en")).toBe(true);
  });
});
