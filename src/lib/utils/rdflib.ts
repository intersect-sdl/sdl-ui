import { NamedNode, Literal, IndexedFormula } from "rdflib";
import type { Quad_Predicate, Quad_Subject } from "rdflib/lib/tf-types";

export function getLiterals(store: IndexedFormula, subject: Quad_Subject, predicate: Quad_Predicate): Array<Literal> {
  console.log("getLiterals");
  return store
    .each(subject, predicate)
    .filter((obj: any) => obj.termType === "Literal")
    .map((lit: Literal) => new Literal(lit.value, lit.language));
}
