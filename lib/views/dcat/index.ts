// @index('./*View.svelte', f => `export { default as ${f.name} } from '${f.path}${f.ext}'`)
export { default as CatalogDetailView } from "./CatalogDetailView.svelte";
export { default as DataServiceDetailView } from "./DataServiceDetailView.svelte";
export { default as DatasetDetailView } from "./DatasetDetailView.svelte";
export { default as DatasetSeriesDetailView } from "./DatasetSeriesDetailView.svelte";
export { default as DistributionDetailView } from "./DistributionDetailView.svelte";
export { default as ResourceDetailView } from "./ResourceDetailView.svelte";
// @endindex

export { default as DataCatalogs } from "./DataCatalogs.svelte";
export { default as CatalogTOC } from "./CatalogTOC.svelte";
export { default as CatalogSidebar } from "./CatalogSidebar.svelte";