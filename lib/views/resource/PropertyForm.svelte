<script lang="ts">
  import type { Snippet } from "svelte";

  import { Button } from "$lib/components/ui/button";
  import { Alert, AlertDescription, AlertTitle } from "$lib/components/ui/alert";

  import { RdfModeToggle } from "./index";

  /**
   * Composer for `PropertyField`s. Owns the surrounding `<form>`,
   * the cancel / submit buttons, and an optional validation summary.
   *
   * The form is *bring-your-own-state*: callers wire each
   * `PropertyField` against their own `$state` slice and pass an
   * `onsubmit` handler that does the actual write-back (e.g. by
   * calling `resource.addProperty(...)` or batching SPARQL updates).
   * This keeps the composer free of any opinion about persistence
   * strategy (single-resource, batched SPARQL Update, optimistic
   * vs pessimistic) — see
   * `planning/designs/ux/editing-primitives.md` §5.
   */

  type Props = {
    /** Form heading shown above the field grid. */
    title?: string;
    /** Optional secondary description under the heading. */
    description?: string;
    /** Submit button label. */
    submitLabel?: string;
    /** Cancel button label. */
    cancelLabel?: string;
    /** Disable submit (e.g. while saving). */
    submitting?: boolean;
    /** Whether to render the in-form RdfMode toggle. */
    showRdfModeToggle?: boolean;
    /** Top-level error (e.g. SHACL violation summary). */
    error?: string;
    /** Pass-through class for the root `<form>`. */
    class?: string;
    /** Field grid contents (typically `PropertyField`s). */
    children?: Snippet;
    /** Optional extra actions rendered to the left of Cancel/Submit. */
    actions?: Snippet;
    /** Called when the form is submitted. */
    onsubmit?: (e: SubmitEvent) => void;
    /** Called when the cancel button is clicked. */
    oncancel?: () => void;
  };

  let {
    title,
    description,
    submitLabel = "Save",
    cancelLabel = "Cancel",
    submitting = false,
    showRdfModeToggle = true,
    error,
    class: className = "",
    children,
    actions,
    onsubmit,
    oncancel,
  }: Props = $props();

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    onsubmit?.(e);
  }
</script>

<form
  class="flex flex-col gap-6 {className}"
  onsubmit={handleSubmit}
  novalidate
>
  {#if title || description || showRdfModeToggle}
    <header class="flex items-start justify-between gap-4">
      <div class="flex flex-col gap-1">
        {#if title}
          <h2 class="text-lg font-semibold text-foreground">{title}</h2>
        {/if}
        {#if description}
          <p class="text-sm text-muted-foreground">{description}</p>
        {/if}
      </div>
      {#if showRdfModeToggle}
        <RdfModeToggle />
      {/if}
    </header>
  {/if}

  {#if error}
    <Alert variant="destructive">
      <AlertTitle>Validation failed</AlertTitle>
      <AlertDescription>{error}</AlertDescription>
    </Alert>
  {/if}

  <div class="flex flex-col gap-5">
    {@render children?.()}
  </div>

  <footer class="flex items-center justify-end gap-2 border-t pt-4">
    {@render actions?.()}
    {#if oncancel}
      <Button type="button" variant="ghost" onclick={oncancel} disabled={submitting}>
        {cancelLabel}
      </Button>
    {/if}
    <Button type="submit" disabled={submitting}>
      {submitting ? "Saving…" : submitLabel}
    </Button>
  </footer>
</form>
