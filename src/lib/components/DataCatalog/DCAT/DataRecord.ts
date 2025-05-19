import type { Literal } from 'rdflib/lib/tf-types';

export interface IDataRecord {
    // application profile	dcterms:conformsTo	dcterms:Standard	R	0..1
    application_profile?: object;
    // change type	adms:status	skos:Concept	R	0..1
    change_type?: object;
    // description	dcterms:description	rdfs:Literal	O	0..n
    description?: Array<Literal>
    // language	dcterms:language	dcterms:LinguisticSystem	O	0..n
    language?: Array<object>;
    // listing date	dcterms:issued	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	O	0..n
    listing_date?: Literal;
    // update/modification date	dcterms:modified	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	M	1..1
    modification_date: Literal;
    // primary topic	foaf:primaryTopic	dcat:Resource	M	1..1
    primary_topic: object;
    // source metadata	dcterms:source	dcat:Resource	O	0..1
    source_metadata?: object;
    // title	dcterms:title	rdfs:Literal	O	0..n
    title?: Array<Literal>;
}
/// Class to represent a DCAT Data Record
export class DataRecord implements IDataRecord {
    // application profile	dcterms:conformsTo	dcterms:Standard	R	0..1
    application_profile?: object;
    // change type	adms:status	skos:Concept	R	0..1
    change_type?: object;
    // description	dcterms:description	rdfs:Literal	O	0..n
    description?: Array<Literal>
    // language	dcterms:language	dcterms:LinguisticSystem	O	0..n
    language?: Array<object>;
    // listing date	dcterms:issued	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	O	0..n
    listing_date?: Literal;
    // update/modification date	dcterms:modified	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	M	1..1
    modification_date!: Literal;
    // primary topic	foaf:primaryTopic	dcat:Resource	M	1..1
    primary_topic!: object;
    // source metadata	dcterms:source	dcat:Resource	O	0..1
    source_metadata?: object;
    // title	dcterms:title	rdfs:Literal	O	0..n
    title?: Array<Literal>;

    constructor (title: [Literal], listing_date: Literal) {
        this.title = title;
        this.listing_date = listing_date;
    }
}