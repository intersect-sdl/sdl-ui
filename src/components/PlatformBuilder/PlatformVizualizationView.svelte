<!-- lib/components/PlatformBuilder/PlatformView.svelte -->
<script lang="ts">
    import type { SosaPlatform } from '@sdl/rdf/vocab/ssn'
  import { color } from 'echarts/core';
    export let platform: SosaPlatform;
  </script>
  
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

  <style lang="postcss">
  .svg-container {
    width: 100%;
    height: 300px;
    overflow: visible;
    border: 1px solid #ccc;
    margin-top: 1rem;
  }

  .platform-box {
    fill: #6c5ce7;
    stroke: #341f97;
    stroke-width: 2;
    rx: 10;
  }

  .subsystem-box {
    fill: #a29bfe;
    stroke: #2d3436;
    stroke-width: 1;
    rx: 5;
  }

  text {
    font-size: 14px;
    fill: #fff;
    pointer-events: none;
  }

  line {
    stroke: #2d3436;
    stroke-width: 2;
  }
  </style>