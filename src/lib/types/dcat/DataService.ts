import type { Literal } from 'rdflib/lib/tf-types';
import type { Resource } from './Resource.js';

export interface DataService extends Resource{
	// endpoint URL	dcat:endpointURL	rdfs:Resource	M	1..n
	endpoint_url: Array<Literal>;
	// endpoint description	dcat:endpointDescription	rdfs:Resource	R	0..n
	endpoint_description?: Array<Literal>;
	// serves dataset	dcat:servesDataset	dcat:Dataset	R	0..n
	serves_dataset?: Array<Literal>;
}