<!-- lib/components/PlatformBuilder/PlatformView.svelte -->
<script lang="ts">
    import type { SosaPlatform } from '@sdl/rdf/vocab/ssn'
    export let platform: SosaPlatform;
  </script>
  
  <style>
    /* same styling as before */
  </style>
  
  <h2>{platform.label}</h2>
  
  {#if platform.subsystems.length > 0}
    <div class="svg-container">
      <svg width="100%" height="100%" viewBox="0 0 800 300">
        <rect x="350" y="50" width="100" height="60" class="platform-box" />
        <text x="400" y="85" text-anchor="middle">{platform.label}</text>
  
        {#each platform.subsystems as subsystem, i}
          {@const sx = 100 + i * 200}
          <line x1={400} y1={110} x2={sx + 50} y2={200} />
          <rect x={sx} y="200" width="100" height="50" class="subsystem-box" />
          <text x={sx + 50} y="230" text-anchor="middle">{subsystem.label}</text>
        {/each}
      </svg>
    </div>
  {:else}
    <p>No subsystems found.</p>
  {/if}