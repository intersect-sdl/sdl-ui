import type { Literal } from 'rdflib/lib/tf-types';
import type { IDataset } from './Dataset';
import { type IResource, Resource } from './Resource';

export interface ICatalog extends IDataset {
	// catalog	dcat:catalog	dcat:Catalog	O	0..n	Aligned
	catalog?: Array<ICatalog>;
	// catalog record	dcat:record	dcat:CatalogRecord	O	0..n	Aligned
	catalog_record?: Array<object>;
	// catalog record	dcat:record	dcat:CatalogRecord	O	0..n	Aligned
	catalog_resource?: Array<IResource>;
	// dataset	dcat:dataset	dcat:Dataset	M	1..n	No Change
	dataset: Array<IDataset>;
	// homepage	foaf:homepage	foaf:Document	R	0..1	Aligned
	homepage?: Object;
	// theme/category	dcat:theme	skos:Concept	O	0..n	Aligned
	themes?: Array<object>;
	// service	dcat:service	dcat:DataService	O	0..n	Aligned
	service?: Array<object>;
}

/// Class representing a DCAT catalog
export class DataCatalog extends Resource {
	// catalog	dcat:catalog	dcat:Catalog	O	0..n	Aligned
	catalog?: Array<DataCatalog>;
	// catalog record	dcat:record	dcat:CatalogRecord	O	0..n	Aligned
	catalog_record?: Array<object>;
	// catalog record	dcat:record	dcat:CatalogRecord	O	0..n	Aligned
	catalog_resource?: Array<IResource>;
	// dataset	dcat:dataset	dcat:Dataset	M	1..n	No Change
	dataset: Array<object>;
	// homepage	foaf:homepage	foaf:Document	R	0..1	Aligned
	homepage?: Object;
	// theme/category	dcat:theme	skos:Concept	O	0..n	Aligned
	themes?: Array<object>;
	// service	dcat:service	dcat:DataService	O	0..n	Aligned
	service?: Array<object>;

	constructor(
		title: Array<Literal>,
		description: Array<Literal>,
		publisher: Array<object>,
		dataset: Array<object>
	) {
		super();
		this.title = title;
		this.description = description;
		this.publisher = publisher;
		this.dataset = dataset;
	}
}
