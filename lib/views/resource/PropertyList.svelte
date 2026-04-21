<script lang="ts">
  import type { Snippet } from "svelte";

  /**
   * Definition list wrapper.
   *
   * Renders a `<dl>` with a 2-column grid (label + value) on `sm+`,
   * single column on smaller viewports.
   */

  type Props = {
    "aria-labelledby"?: string;
    class?: string;
    children: Snippet;
  };

  let {
    "aria-labelledby": ariaLabelledby,
    class: className = "",
    children,
  }: Props = $props();
</script>

<dl
  aria-labelledby={ariaLabelledby}
  class="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-[max-content_minmax(0,1fr)] {className}"
>
  {@render children()}
</dl>
