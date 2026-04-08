<script lang="ts">
   /**
   * Item Data
   */
  export let item: string | undefined = undefined;
  export let style: string = ''
</script>

<li {style}>{item}</li>