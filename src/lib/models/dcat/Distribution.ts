import type { Literal } from 'rdflib/lib/tf-types';
import { type Distribution as IDistribution } from '$lib/types/dcat/Distribution';
import { Resource } from './Resource';


/// Class representing a DCAT distribution
export class Distribution extends Resource implements IDistribution {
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
  // download URL	dcat:downloadURL	rdfs:Resource	O	0..1	No Change
  download_url!: Literal;
  // format	dcterms:format	dcterms:MediaType	R	0..1	Fixed
  format?: Literal;
  // has policy odrl:hasPolicy odrl:Policy ?  ?   ?
  has_policy?: Literal;
  // license	dcterms:license	dcterms:LicenseDocument	M	1..1	Aligned
  license: Literal | Array<Literal>;
  // media type	dcat:mediaType	dcterms:MediaType	O	0..1	Fixed
  media_type?: Literal;
  // packaging format	dcat:packageFormat	dcterms:MediaType	O	0..1	Aligned
  packaging_format?: Literal;
  // spatial resolution in meters	dcat:spatialResolutionInMeters	xsd:decimal	O	0..1	Aligned
  spatial_resolution?: Literal;
  // temporal resolution	dcat:temporalResolution	xsd:duration	R	0..1	Aligned
  temporal_resolution?: Literal;

  constructor(uri: string, license: Literal | Array<Literal>) {
    super(uri);
    this.license = license;
  }
}