<script lang="ts">
  import { cn } from "$lib/utils/cn";
  import type { Snippet } from "svelte";

  type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

  interface BadgeProps {
    variant?: BadgeVariant;
    class?: string;
    children?: Snippet;
  }

  const { variant = "default", class: className = "", children }: BadgeProps = $props();

  const variantClasses: Record<BadgeVariant, string> = {
    default: "bg-primary text-primary-foreground",
    secondary: "bg-muted text-muted-foreground",
    destructive: "bg-destructive text-white",
    outline: "border border-border text-foreground bg-transparent",
  };

  const badgeClasses = $derived(
    cn(
      "inline-flex items-center rounded px-1.5 py-0.5 text-xs font-mono font-medium",
      variantClasses[variant],
      className
    )
  );
</script>

<span class={badgeClasses}>
  {@render children?.()}
</span>
