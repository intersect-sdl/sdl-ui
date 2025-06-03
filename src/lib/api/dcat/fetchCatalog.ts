import { graph, Namespace, NamedNode, IndexedFormula, parse } from "rdflib";
import { Catalog, Dataset } from "@sdl/rdf/vocab/dcat";
import { getLiterals } from "$lib/utils/rdflib";

import { dcat } from '@sdl/rdf/vocab'



const DCAT = Namespace("http://www.w3.org/ns/dcat#");
const DCT = Namespace("http://purl.org/dc/terms/");
const RDF = Namespace("http://www.w3.org/1999/02/22-rdf-syntax-ns#");

export async function fetchCatalog(): Promise<Catalog> {

  console.log(dcat)
  const store: IndexedFormula = graph();

  let uri = "http://localhost:8000/";
  console.log("blah");
  let res = await fetch(uri, {
    headers: {
      Accept: "text/turtle",
    },
  });

  const parse_string = await res.text();

  try {
    await parse(parse_string, store, "http://acl-sdl.ornl.gov/dms/drs/", "text/turtle");
  } catch (error) {
    console.log(error);
  }

  const catalogNode = store.any(undefined, RDF("type"), DCAT("Catalog")) as NamedNode;
  if (!catalogNode) throw new Error("No DCAT catalog found");

  const catalogUri = catalogNode.value;
  const title = getLiterals(store, catalogNode, DCT("title"));
  const description = getLiterals(store, catalogNode, DCT("description"));

  const catalogNodes = store.each(catalogNode, DCAT("catalog")) as NamedNode[];
  const catalogs: Catalog[] = catalogNodes.map(
    (catalog: NamedNode) =>
      new Catalog(
        catalog.value,
        getLiterals(store, catalog, DCT("title")),
        getLiterals(store, catalog, DCT("description")),
        getLiterals(store, catalog, DCT("publisher")),
        null,
        null
      )
  );

  const datasetNodes = store.each(catalogNode, DCAT("dataset")) as NamedNode[];
  const datasets: Dataset[] = datasetNodes.map(
    (dataset: NamedNode) =>
      new Dataset(dataset.value, getLiterals(store, dataset, DCT("title")), getLiterals(store, dataset, DCT("description")), getLiterals(store, dataset, DCT("publisher")))
  );
  console.log(datasets);

  return new Catalog(catalogUri, title, description, getLiterals(store, catalogNode, DCT("publisher")), catalogs, datasets);
}
