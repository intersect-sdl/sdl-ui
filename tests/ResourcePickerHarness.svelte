<script lang="ts">
  import ResourcePicker, {
    type ResourceOption,
    type ResourceQuery,
  } from "$lib/views/resource/ResourcePicker.svelte";

  type Props = {
    options?: ResourceOption[];
    /** When true, query rejects with `Error("boom")`. */
    fail?: boolean;
    /** When true, query never resolves. */
    pending?: boolean;
    value?: string;
    selected?: ResourceOption;
    id?: string;
    placeholder?: string;
    ariaLabel?: string;
    disabled?: boolean;
    clearable?: boolean;
    onChange?: (opt: ResourceOption | null) => void;
  };

  let {
    options = [],
    fail = false,
    pending = false,
    value = $bindable(),
    selected = $bindable(),
    id,
    placeholder,
    ariaLabel,
    disabled,
    clearable = true,
    onChange,
  }: Props = $props();

  const query: ResourceQuery = async (search) => {
    if (pending) return new Promise(() => {});
    if (fail) throw new Error("boom");
    const term = search.trim().toLowerCase();
    if (!term) return options;
    return options.filter((o) => o.label.toLowerCase().includes(term));
  };
</script>

<ResourcePicker
  bind:value
  bind:selected
  {query}
  {id}
  {placeholder}
  {ariaLabel}
  {disabled}
  {clearable}
  {onChange}
/>
