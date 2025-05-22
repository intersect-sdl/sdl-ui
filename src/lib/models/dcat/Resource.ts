import type { Literal, NamedNode as INamedNode} from 'rdflib/lib/tf-types';
import { NamedNode } from 'rdflib';

export class Resource extends NamedNode {
  // access rights	dcterms:accessRights	dcterms:RightsStatement	O	0..1	Aligned
  access_rights?: Array<Literal>;
  // contact point	dcat:contactPoint	vcard:Kind	O	0..n	Aligned
  contact_point?: Array<object>;
  // creator	dcterms:creator	dcterms:Agent	O	0..n	Aligned
  creator?: Array<object>;
  // description	dcterms:description	rdfs:Literal	M	1..n	Multilingual support
  description!: Array<Literal>;
  // has part	dcterms:hasPart	dcat:Catalog	O	0..n	Aligned
  has_part?: Array<object>;
  // has version	dcat:hasVersion	dcat:Dataset	O	0..n	Aligned
  has_version?: Array<object>;
  // identifier	dcterms:identifier	rdfs:Literal	O	0..n	Aligned
  identifier?: Array<Literal>;

  // keyword/tag	dcat:keyword	rdfs:Literal	O	0..n	Aligned
  keyword?: Array<Literal>;
  // homepage	foaf:homepage	foaf:Document	R	0..1	Aligned
  landing_page?: Array<Literal>;
  // license	dcterms:license	dcterms:LicenseDocument	R	0..1	Aligned
  license?: Literal | Array<Literal>;
  // language	dcterms:language	dcterms:LinguisticSystem	R	0..n	Aligned
  language?: Array<object>;
  // update/modification date	dcterms:modified	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	R	0..1	Aligned
  modification_date?: Array<Literal>;

  // qualified attribution	prov:qualifiedAttribution	prov:Attribution	O	0..n	Aligned
  qualified_attribution?: Array<object>;
  // qualified relation	dcat:qualifiedRelation	dcat:Relationship	O	0..n	Aligned
  qualified_relation?: Array<object>;
  // rights	dcterms:rights	dcterms:RightsStatement	R	0..n	Aligned
  rights?: Array<object>;

  // release date	dcterms:issued	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	R	0..1	Aligned
  release_date?: Literal;
  // themes	dcat:themeTaxonomy	skos:ConceptScheme	R	0..n	Aligned
  theme?: Array<object>;
  // title	dcterms:title	rdfs:Literal	M	1..n	Multilingual support
  title!: Array<Literal>;
  // title	dcterms:type	rdfs:Class	O	0..1	Multilingual support
  type?: Array<Literal>;
  // publisher	dcterms:publisher	foaf:Agent	M	1..1	Aligned
  publisher?: Array<Literal>;

  constructor(uri: string, title: Array<Literal>, description: Array<Literal>, publisher: Array<Literal>) {
    super(uri);
    this.title = title;
    this.description = description;
    this.publisher = publisher;
  }

  getTitle(language = "en"): string {
    return this.title.find((t) => t.language === language)?.value ?? this.title[0]?.value ?? "(no title)";
  }

  getDescription(language = "en"): string {
    return this.description.find((t) => t.language === language)?.value ?? this.description[0]?.value ?? "(no title)";
  }

  getPublisher(language = "en"): string {
    return this.publisher.find((t) => t.language === language)?.value ?? this.publisher[0]?.value ?? "(no title)";
  }
}