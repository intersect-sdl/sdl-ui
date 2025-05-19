import type { Literal } from 'rdflib/lib/tf-types';

export interface IDistribution {
    // access rights	dcterms:accessRights	dcterms:RightsStatement	O	0..1	Aligned
    access_rights?: object;
    // access URL	dcat:accessURL	rdfs:Resource	R	0..1	No Change
    access_url: Literal;
    // access service	dcat:accessService	dcat:DataService	O	0..n	Aligned
    access_service?: Array<Literal>;
    // byte size	dcat:byteSize	xsd:nonNegativeInteger	O	0..1	Aligned
    byte_size?: Number;
    // compression format	dcat:compressFormat	dcterms:MediaType	O	0..1	Aligned
    compression_format?: Literal;
    // conforms to	dcterms:conformsTo	dcterms:Standard	O	0..n	No Change
    conforms_to?: Literal;
    // description	dcterms:description	rdfs:Literal	M	1..n	Multilingual support
    description: Array<Literal>;
    // download URL	dcat:downloadURL	rdfs:Resource	O	0..1	No Change
    download_url: Literal;
    // format	dcterms:format	dcterms:MediaType	R	0..1	Fixed
    format?: Literal;
    // has policy odrl:hasPolicy odrl:Policy ?  ?   ?
    has_policy?: Literal;
    // license	dcterms:license	dcterms:LicenseDocument	M	1..1	Aligned
    license: Array<Literal>;
    // media type	dcat:mediaType	dcterms:MediaType	O	0..1	Fixed
    media_type?: Literal;
    // update/modification date	dcterms:modified	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	R	0..1	Aligned
    modification_date?: Array<Literal>;
    // packaging format	dcat:packageFormat	dcterms:MediaType	O	0..1	Aligned
    packaging_format?: Literal;
    // release date	dcterms:issued	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	R	0..1	Aligned
    release_date?: Literal;
    // rights	dcterms:rights	dcterms:RightsStatement	R	0..n	Aligned
    rights?: Literal;
    // spatial resolution in meters	dcat:spatialResolutionInMeters	xsd:decimal	O	0..1	Aligned
    spatial_resolution?: Literal;
    // temporal resolution	dcat:temporalResolution	xsd:duration	R	0..1	Aligned
    temporal_resolution?: Literal;
    // title	dcterms:title	rdfs:Literal	M	1..n	Multilingual support
    title?: Array<Literal>;
    // uuid -> adding uuid for intersect compliance
    // might need our own application profile
    uuid: string
}

/// Class representing a DCAT distribution
export class Distribution implements IDistribution {
    // access rights	dcterms:accessRights	dcterms:RightsStatement	O	0..1	Aligned
    access_rights?: object;
    // access URL	dcat:accessURL	rdfs:Resource	R	0..1	No Change
    access_url!: Literal;
    // access service	dcat:accessService	dcat:DataService	O	0..n	Aligned
    access_service?: Array<Literal>;
    // byte size	dcat:byteSize	xsd:nonNegativeInteger	O	0..1	Aligned
    byte_size?: Number;
    // compression format	dcat:compressFormat	dcterms:MediaType	O	0..1	Aligned
    compression_format?: Literal;
    // conforms to	dcterms:conformsTo	dcterms:Standard	O	0..n	No Change
    conforms_to?: Literal;
    // description	dcterms:description	rdfs:Literal	M	1..n	Multilingual support
    description!: Array<Literal>;
    // download URL	dcat:downloadURL	rdfs:Resource	O	0..1	No Change
    download_url!: Literal;
    // format	dcterms:format	dcterms:MediaType	R	0..1	Fixed
    format?: Literal;
    // has policy odrl:hasPolicy odrl:Policy ?  ?   ?
    has_policy?: Literal;
    // license	dcterms:license	dcterms:LicenseDocument	M	1..1	Aligned
    license!: Array<Literal>;
    // media type	dcat:mediaType	dcterms:MediaType	O	0..1	Fixed
    media_type?: Literal;
    // update/modification date	dcterms:modified	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	R	0..1	Aligned
    modification_date?: Array<Literal>;
    // packaging format	dcat:packageFormat	dcterms:MediaType	O	0..1	Aligned
    packaging_format?: Literal;
    // release date	dcterms:issued	rdfs:Literal (typed as xsd:date, xsd:dateTime, xsd:gYear or xsd:gYearMonth)	R	0..1	Aligned
    release_date?: Literal;
    // rights	dcterms:rights	dcterms:RightsStatement	R	0..n	Aligned
    rights?: Literal;
    // spatial resolution in meters	dcat:spatialResolutionInMeters	xsd:decimal	O	0..1	Aligned
    spatial_resolution?: Literal;
    // temporal resolution	dcat:temporalResolution	xsd:duration	R	0..1	Aligned
    temporal_resolution?: Literal;
    // title	dcterms:title	rdfs:Literal	M	1..n	Multilingual support
    title?: Array<Literal>;

    uuid!: string;
}