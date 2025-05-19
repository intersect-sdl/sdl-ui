<script lang="ts">
	import { onMount } from 'svelte';

	import { parse, graph, Namespace } from 'rdflib';
	import type { IndexedFormula, NamedNode } from 'rdflib';

	import { type ICatalog as Catalog } from './DCAT/Catalog';
	import { type IDataset as Dataset } from './DCAT/Dataset';
	import DataCatalog from './DataCatalog.svelte';
	import type { Literal } from 'rdflib/lib/tf-types';

	var TERMS = Namespace('http://purl.org/dc/terms/');
	var DCAT = Namespace('http://www.w3.org/ns/dcat#');

	export let catalogs: Array<Catalog> = [];
	let g: IndexedFormula;

	import catalog from './repositories.ttl?raw'

	export let subject_uri = 'http://acl.intersect.ornl.gov/dms/drs/';

	function getDataset(n: NamedNode): Dataset {
		let titles: Array<Literal> = [];
		let description: Array<Literal> = [];
		let publisher: Array<object> = [];

		// Get the titles
		let _title_items = g.statementsMatching(n, TERMS('title'), undefined);
		for (let i = 0; i < _title_items.length; i++) {
			titles.push(_title_items[i].object as Literal);
		}

		// Get the descriptions
		let _description_items = g.statementsMatching(n, TERMS('description'), undefined);
		for (let i = 0; i < _description_items.length; i++) {
			description.push(_description_items[i].object as Literal);
		}

		let _publisher_items = g.statementsMatching(n, TERMS('publisher'), undefined);
		for (const index in _publisher_items) {
			publisher.push(_publisher_items[index].object);
		}

		let dataset: Dataset = {
			title: titles,
			description: description,
			publisher: publisher
		};

		console.log(n, dataset)
		return dataset;
	}

	function getCatalog(g: IndexedFormula, n: NamedNode): Catalog {
		let titles: Array<Literal> = [];
		let description: Array<Literal> = [];
		let publisher: Array<object> = [];
		let dataset: Array<Dataset> = [];
		let catalog: Array<Catalog> = [];

		// Get the titles
		let _title_items = g.statementsMatching(n, TERMS('title'));
		console.log(n, _title_items)
		for (let i = 0; i < _title_items.length; i++) {
			titles.push(_title_items[i].object as Literal);
		}

		// Get the descriptions
		let _description_items = g.statementsMatching(n, TERMS('description'), undefined);
		console.log(n, _description_items)
		for (let i = 0; i < _description_items.length; i++) {
			description.push(_description_items[i].object as Literal);
		}

		let _publisher_items = g.statementsMatching(n, TERMS('publisher'), undefined);
		for (const index in _publisher_items) {
			publisher.push(_publisher_items[index].object);
		}

		let _dataset_items = g.statementsMatching(n, DCAT('dataset'), undefined);
		console.log(_dataset_items)
		for (const index in _dataset_items) {
			console.log(_dataset_items[index])
			dataset.push(getDataset(_dataset_items[index].object));
		}

		let _catalog_items = g.statementsMatching(n, DCAT('catalog'), undefined);
		for (const index in _catalog_items) {
			console.log(_catalog_items[index].object)
			catalog.push(getCatalog(_catalog_items[index].object));
		}

		let new_catalog: Catalog = {
			title: titles,
			description: description,
			publisher: publisher,
			dataset: dataset,
			catalog: catalog
		};

		//console.log(catalog)
		return new_catalog;
	}

	function fetch(): void {
		g = graph();
		//var f = new Fetcher(g);
		//let uri = 'http://data.localhost/catalog';
		//let uri = './acl.rdf';
		//const response = await f.load(uri);

		parse(catalog, g, "http://localhost/dms/drs/")

		// check if the response is ok, otherwise log the problem to the console
		// if (!response.ok) {
		// 	console.log(`not able to load resource (${response.status}): ${await response.text()}`);
		// }

		console.log(g)

		let subject = new NamedNode(subject_uri)
		var items = g.each(subject, DCAT('catalog'));
		for (const index in items) {
			let n = items[index] as NamedNode;
			console.log('catalog: ', n)
			catalogs.push(getCatalog(g, n));
			catalogs = catalogs;
		}

		return
	}

	onMount(() => {
		fetch();
	});
</script>

<div>
	{#each catalogs as catalog}
		<DataCatalog catalog={catalog} />
	{/each}
</div>

<style>
</style>
