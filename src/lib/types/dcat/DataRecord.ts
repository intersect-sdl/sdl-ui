import type { Literal } from 'rdflib/lib/tf-types';
import type { Resource } from './Resource';

export interface DataRecord extends Resource {
    // application profile	dcterms:conformsTo	dcterms:Standard	R	0..1
    application_profile?: object;
    // change type	adms:status	skos:Concept	R	0..1
    change_type?: object;
    // language	dcterms:language	dcterms:LinguisticSystem	O	0..n
    language?: Array<object>;
    // listing date	dcterms:issued	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	O	0..n
    listing_date?: Literal;
    // primary topic	foaf:primaryTopic	dcat:Resource	M	1..1
    primary_topic: object;
    // source metadata	dcterms:source	dcat:Resource	O	0..1
    source_metadata?: object;
}