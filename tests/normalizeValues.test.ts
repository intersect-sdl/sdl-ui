import { describe, it, expect } from "vitest";

import { normalizeValues } from "$lib/views/resource/normalizeValues";

describe("normalizeValues", () => {
  it("returns [] for null / undefined / empty string", () => {
    expect(normalizeValues(null)).toEqual([]);
    expect(normalizeValues(undefined)).toEqual([]);
    expect(normalizeValues("")).toEqual([]);
  });

  it("wraps scalar strings into a single NormalizedValue", () => {
    expect(normalizeValues("hello")).toEqual([{ text: "hello" }]);
  });

  it("stringifies numbers and booleans", () => {
    expect(normalizeValues(42)).toEqual([{ text: "42" }]);
    expect(normalizeValues(true)).toEqual([{ text: "true" }]);
  });

  it("extracts language + datatype from rdflib-like Literal", () => {
    const literal = {
      termType: "Literal",
      value: "bonjour",
      language: "fr",
      datatype: { value: "http://www.w3.org/2001/XMLSchema#string" },
    };
    expect(normalizeValues(literal)).toEqual([
      {
        text: "bonjour",
        lang: "fr",
        datatype: "http://www.w3.org/2001/XMLSchema#string",
      },
    ]);
  });

  it("maps NamedNode to { text, resource }", () => {
    const named = { termType: "NamedNode", value: "http://example.org/x" };
    expect(normalizeValues(named)).toEqual([
      { text: "http://example.org/x", resource: "http://example.org/x" },
    ]);
  });

  it("filters null entries from arrays", () => {
    expect(normalizeValues(["a", "", null, "b"])).toEqual([
      { text: "a" },
      { text: "b" },
    ]);
  });

  it("skips Literals with empty value", () => {
    expect(normalizeValues({ termType: "Literal", value: "" })).toEqual([]);
  });
});
