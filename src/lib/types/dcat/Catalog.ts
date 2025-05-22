import { type Dataset } from './Dataset';
import { type Resource } from './Resource';

export interface Catalog extends Dataset {
	// catalog	dcat:catalog	dcat:Catalog	O	0..n	Aligned
	catalog?: Array<Catalog>;
	// catalog record	dcat:record	dcat:CatalogRecord	O	0..n	Aligned
	catalog_record?: Array<object>;
	// catalog record	dcat:record	dcat:CatalogRecord	O	0..n	Aligned
	catalog_resource?: Array<Resource>;
	// dataset	dcat:dataset	dcat:Dataset	M	1..n	No Change
	dataset: Array<Dataset>;
	// homepage	foaf:homepage	foaf:Document	R	0..1	Aligned
	homepage?: Object;
	resource?: Array<Resource>
	// theme/category	dcat:theme	skos:Concept	O	0..n	Aligned
	themes?: Array<object>;
	// service	dcat:service	dcat:DataService	O	0..n	Aligned
	service?: Array<object>;
}
