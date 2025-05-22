<script lang="ts">
    import { DataService } from '../../types/dcat/DataService'

export let ds: DataService;

</script>

{#if ds.endpoint}
    <p><span>Endpoint:</span>{ds.endpoint}</p>
{/if}
{#if ds.contactPoint}
    <p><span>Contact Point:</span>{ds.contactPoint}</p>
{/if}
{#if ds.publisher}
    <p><span>Publisher:</span>{ds.publisher}</p>
{/if}
{#if ds.title}
    <p><span>Title:</span>{ds.title}</p>
{/if}
{#if ds.endpoint_description}
    <p><span>Endpoint Description:</span>{ds.endpoint_description}</p>
{/if}
{#if ds.license}
    <p><span>License</span>{ds.license}</p>
{/if}
{#if ds.serves_dataset}
    <p><span>serves Dataset:</span>{ds.serves_dataset}</p>
{/if}
{#if ds.keyword}
    <p><span>keywords:</span>{ds.keyword}</p>
{/if}
{#if ds.spatial_resolution}
    <p><span></span>{ds.spatial_resolution}</p>
{/if}
{#if ds.temporal_resolution}
    <p><span></span>{ds.temporal_resolution}</p>
{/if}
{#if ds.theme}
    <p><span></span>{ds.theme}</p>
{/if}
{#if ds.access_rights}
    <p><span></span>{ds.access_rights}</p>
{/if}
{#if ds.conforms_to}
    <p><span></span>{ds.conforms_to}</p>
{/if}
{#if ds.creation_date}
    <p><span></span>{ds.creation_date}</p>
{/if}
{#if ds.creator}
    <p><span></span>{ds.creator}</p>
{/if}
{#if ds.description}
    <p><span></span>{ds.description}</p>
{/if}
{#if ds.identifier}
    <p><span></span>{ds.identifier}</p>
{/if}
{#if ds.language}
    <p><span></span>{ds.language}</p>
{/if}
{#if ds.modification_date}
    <p><span></span>{ds.modification_date}</p>
{/if}
{#if ds.rights}
    <p><span></span>{ds.rights}</p>
{/if}
{#if ds.rights_holder}
    <p><span></span>{ds.rights_holder}</p>
{/if}
{#if ds.spatial_coverage}
    <p><span></span>{ds.spatial_coverage}</p>
{/if}
{#if ds.status}
    <p><span></span>{ds.status}</p>
{/if}
{#if ds.termporal_coverage}
    <p><span></span>{ds.termporal_coverage}</p>
{/if}
{#if ds.category}
    <p><span></span>{ds.category}</p>
{/if}
{#if ds.quality_measurement}
    <p><span></span>{ds.quality_measurement}</p>
{/if}
{#if ds.qualifie_attribution}
    <p><span></span>{ds.qualifie_attribution}</p>
{/if}
{#if ds.was_used_by}
    <p><span></span>{ds.was_used_by}</p>
{/if}
{#if ds.geographic_bounding_box}
    <p><span></span>{ds.geographic_bounding_box}</p>
{/if}