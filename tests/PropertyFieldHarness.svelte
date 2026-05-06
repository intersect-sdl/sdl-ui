<script lang="ts">
  import PropertyField from "$lib/views/resource/PropertyField.svelte";
  import RdfModeProvider from "$lib/views/resource/RdfModeProvider.svelte";
  import type { LangValue } from "$lib/views/resource/langValue";
  import type { RdfMode } from "$lib/views/resource/rdfMode";

  type Props = {
    mode?: RdfMode;
    key?: string;
    label?: string;
    predicate?: string;
    as?:
      | "text"
      | "link"
      | "date"
      | "uri"
      | "lang"
      | "boolean"
      | "number"
      | "enum"
      | "html";
    multivalued?: boolean;
    multiline?: boolean;
    required?: boolean;
    disabled?: boolean;
    error?: string;
    id?: string;
    value?: string | string[] | boolean | LangValue | LangValue[];
  };

  let {
    mode = "off",
    key,
    label,
    predicate,
    as,
    multivalued,
    multiline,
    required,
    disabled,
    error,
    id,
    value = $bindable(),
  }: Props = $props();
</script>

<RdfModeProvider initial={mode} showToggle={false}>
  <PropertyField
    {key}
    {label}
    {predicate}
    {as}
    {multivalued}
    {multiline}
    {required}
    {disabled}
    {error}
    {id}
    bind:value
  />
</RdfModeProvider>
