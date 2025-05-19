<script lang="ts">
import Dataset from '$lib/components/DataCatalog/Dataset.svelte' //DataCatalog/Dataset.svelte'

import { type IExperiment } from './IExperiment'

export let experiment : IExperiment;
</script>

<h1>Experiment</h1>
<h2>{ experiment.name }</h2>

<h2>Synopsis</h2>
<div>
    { experiment.synopsis }
</div>

<h2>Results</h2>
{#each experiment.datasets as ds}
    <Dataset item={ds} />
{/each}