<script lang="ts">
  import type { Snippet } from "svelte";
  import { ChevronDown, ChevronUp, X } from "lucide-svelte";

  import { Button } from "$lib/components/ui/button";

  /**
   * Reusable list row for multivalued `PropertyField` widgets.
   *
   * Renders the widget-specific control (passed as the `children`
   * snippet) inside a horizontal flex row, with a trailing column of
   * row controls: optional move-up / move-down (when `onMoveUp` /
   * `onMoveDown` are supplied) and a destructive remove button.
   *
   * Reorder controls follow the same pattern as the GitHub-style
   * "move up / move down" pickers — keyboard-friendly, screen-reader
   * announced, and disabled at list boundaries. A drag-and-drop
   * sortable variant can be layered on top later without changing
   * the public contract.
   */

  type Props = {
    /** Index of this row within the parent list. */
    index: number;
    /** Total number of rows; used to disable the move-down button. */
    count: number;
    /** Accessible noun for the row, e.g. `"Keyword 2"`. */
    label: string;
    /** Disable all row controls (e.g. while submitting). */
    disabled?: boolean;
    /** Hide the row controls entirely (single-row degenerate case). */
    hideControls?: boolean;
    /** Remove this row. */
    onRemove?: (index: number) => void;
    /** Move this row up; omit to hide the up button. */
    onMoveUp?: (index: number) => void;
    /** Move this row down; omit to hide the down button. */
    onMoveDown?: (index: number) => void;
    /** Widget content (the actual `<Input>` / `<Textarea>` / etc.). */
    children: Snippet;
  };

  let {
    index,
    count,
    label,
    disabled = false,
    hideControls = false,
    onRemove,
    onMoveUp,
    onMoveDown,
    children,
  }: Props = $props();

  const canMoveUp = $derived(!!onMoveUp && index > 0);
  const canMoveDown = $derived(!!onMoveDown && index < count - 1);
</script>

<li class="flex items-center gap-2">
  <div class="flex-1 min-w-0">
    {@render children()}
  </div>
  {#if !hideControls}
    {#if onMoveUp}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onclick={() => onMoveUp?.(index)}
        aria-label={`Move ${label} up`}
        disabled={disabled || !canMoveUp}
      >
        <ChevronUp class="size-4" />
      </Button>
    {/if}
    {#if onMoveDown}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onclick={() => onMoveDown?.(index)}
        aria-label={`Move ${label} down`}
        disabled={disabled || !canMoveDown}
      >
        <ChevronDown class="size-4" />
      </Button>
    {/if}
    {#if onRemove}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onclick={() => onRemove?.(index)}
        aria-label={`Remove ${label}`}
        {disabled}
      >
        <X class="size-4" />
      </Button>
    {/if}
  {/if}
</li>
