import type { Literal } from 'rdflib/lib/tf-types';
import type { DataService as IDataService } from '$lib/types/dcat/DataService.js';

import { Resource } from './Resource.js';

///
export class DataService extends Resource implements IDataService {
	// endpoint URL	dcat:endpointURL	rdfs:Resource	M	1..n
	endpoint_url!: Array<Literal>;
	// endpoint description	dcat:endpointDescription	rdfs:Resource	R	0..n
	endpoint_description?: Array<Literal>;
	// serves dataset	dcat:servesDataset	dcat:Dataset	R	0..n
	serves_dataset?: Array<Literal>;
}