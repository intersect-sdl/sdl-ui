<script lang="ts">
  import PropertyForm from "$lib/views/resource/PropertyForm.svelte";
  import RdfModeProvider from "$lib/views/resource/RdfModeProvider.svelte";

  type Props = {
    title?: string;
    description?: string;
    submitLabel?: string;
    cancelLabel?: string;
    submitting?: boolean;
    showRdfModeToggle?: boolean;
    error?: string;
    showCancel?: boolean;
    onsubmit?: (e: SubmitEvent) => void;
    oncancel?: () => void;
  };

  let {
    title,
    description,
    submitLabel,
    cancelLabel,
    submitting,
    showRdfModeToggle = false,
    error,
    showCancel = false,
    onsubmit,
    oncancel,
  }: Props = $props();
</script>

<RdfModeProvider initial="off" showToggle={false}>
  <PropertyForm
    {title}
    {description}
    {submitLabel}
    {cancelLabel}
    {submitting}
    {showRdfModeToggle}
    {error}
    {onsubmit}
    oncancel={showCancel ? (oncancel ?? (() => {})) : undefined}
  >
    <input type="text" aria-label="dummy" />
  </PropertyForm>
</RdfModeProvider>
