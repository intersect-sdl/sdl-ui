import type { Literal } from 'rdflib/lib/tf-types';
import { Resource } from './Resource';
import { Dataset } from "./Dataset";

/// Class representing a DCAT catalog
export class Catalog extends Dataset {
  // catalog	dcat:catalog	dcat:Catalog	O	0..n	Aligned
  catalog?: Array<Catalog>;
  // catalog record	dcat:record	dcat:CatalogRecord	O	0..n	Aligned
  catalog_record?: Array<Resource>;
  // catalog record	dcat:record	dcat:CatalogRecord	O	0..n	Aligned
  catalog_resource?: Array<Resource>;
  // dataset	dcat:dataset	dcat:Dataset	M	1..n	No Change
  dataset: Array<object>;
  // homepage	foaf:homepage	foaf:Document	R	0..1	Aligned
  homepage?: Object;
  // theme/category	dcat:theme	skos:Concept	O	0..n	Aligned
  themes?: Array<object>;
  // service	dcat:service	dcat:DataService	O	0..n	Aligned
  service?: Array<object>;

  constructor(uri: string, title: Array<Literal>, description: Array<Literal>, publisher: Array<object>, catalog: Array<Catalog>, dataset: Array<object>) {
    super(uri, title, description, publisher);
	this.catalog = catalog;
  }
}
