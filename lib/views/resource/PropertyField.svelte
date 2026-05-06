<script lang="ts">
  import { Plus } from "lucide-svelte";

  import { Badge } from "$lib/components/ui/badge";
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Label } from "$lib/components/ui/label";
  import { Switch } from "$lib/components/ui/switch";
  import { Textarea } from "$lib/components/ui/textarea";
  import * as Select from "$lib/components/ui/select";
  import * as Tooltip from "$lib/components/ui/tooltip";

  import { getPredicate, type PredicateMeta } from "$lib/views/predicates";
  import MultivaluedRow from "./MultivaluedRow.svelte";
  import { COMMON_LANGUAGES, toLangValues, type LangValue } from "./langValue";
  import { getRdfMode } from "./rdfMode";
  import ResourcePicker, {
    type ResourceOption,
    type ResourceQuery,
  } from "./ResourcePicker.svelte";

  /**
   * Edit-mode counterpart to `PropertyDisplay`. Renders a single
   * labelled form control bound to one or many string values.
   *
   * The component is intentionally a *controlled* widget: it does
   * not write back into an `@sdl/rdf` resource on its own. Parents
   * receive updates via `bind:value` and decide how to persist
   * (typically a `PropertyForm` collects all bindings and applies
   * them in one `addProperty` / SPARQL Update batch on submit).
   *
   * Widget selection is driven by registry `as`:
   *
   * | `as`                  | Widget                                    |
   * | --------------------- | ----------------------------------------- |
   * | `text` (default)      | `Input` (or `Textarea` when `multiline`)  |
   * | `lang`                | `Input` + language `Select`               |
   * | `date`                | `Input type="date"`                       |
   * | `link` / `uri`        | `Input type="url"`                        |
   * | `number`              | `Input type="number"`                     |
   * | `boolean`             | `Switch`                                  |
   * | `enum`                | `Select` over `meta.enum`                 |
   *
   * Multivalued fields render one widget per value plus an `+ Add`
   * button. For `as: "resource"`, the field renders a typed
   * `ResourcePicker` (Combobox) and requires a `resourceQuery`
   * prop; without one, it falls back to a plain `Input type="url"`.
   */

  type As = NonNullable<PredicateMeta["as"]>;

  type Props = {
    /** Lookup key into the predicate registry. */
    key?: string;
    /** Override the registry label. */
    label?: string;
    /** Override the registry CURIE shown in the RDFa badge. */
    predicate?: string;
    /** Override the registry render strategy. */
    as?: As;
    /** Whether the field accepts multiple values. */
    multivalued?: boolean;
    /** Render the text widget as a multi-line `Textarea`. */
    multiline?: boolean;
    /** Mark the field as required (announced to AT). */
    required?: boolean;
    /** Disable the control. */
    disabled?: boolean;
    /** Tooltip text for the predicate badge. */
    description?: string;
    /** Validation error message (renders in `role="alert"`). */
    error?: string;
    /** Pass-through stable id; auto-generated when omitted. */
    id?: string;
    /**
     * Bound value. `string` for single-valued, `string[]` for
     * `multivalued`. `boolean` is also accepted for `as="boolean"`.
     * For `as: "lang"`, accepts `LangValue` / `LangValue[]` to carry
     * the BCP-47 language tag alongside the literal.
     */
    value?: string | string[] | boolean | LangValue | LangValue[];
    /** Async lookup for `as: "resource"`. */
    resourceQuery?: ResourceQuery;
    /** Cached label for the current resource value (avoids a
     *  round-trip just to render the trigger after a reload). */
    resourceSelected?: ResourceOption;
    /** Pass-through class for the root wrapper. */
    class?: string;
  };

  let {
    key,
    label,
    predicate,
    as,
    multivalued,
    multiline = false,
    required = false,
    disabled = false,
    description,
    error,
    id,
    value = $bindable(),
    resourceQuery,
    resourceSelected = $bindable(),
    class: className = "",
  }: Props = $props();

  const meta = $derived(key ? getPredicate(key) : undefined);
  const resolvedLabel = $derived(label ?? meta?.label ?? key ?? "Property");
  const resolvedPredicate = $derived(predicate ?? meta?.predicate ?? "");
  const resolvedAs = $derived<As>(as ?? meta?.as ?? "text");
  const resolvedMultivalued = $derived(multivalued ?? meta?.multivalued ?? false);
  const resolvedDescription = $derived(
    description ?? meta?.description ?? meta?.iri ?? resolvedPredicate,
  );
  const enumOptions = $derived(meta?.enum ?? []);

  /** Per-instance fallback id so `<label for>` works without a prop. */
  const componentId = $props.id();
  const fieldId = $derived(id ?? `pf-${componentId}`);
  const errorId = $derived(`${fieldId}-error`);

  const rdfMode = getRdfMode();
  const badgeClass = $derived(
    rdfMode.value === "always"
      ? "ml-2 font-mono text-xs"
      : rdfMode.value === "off"
        ? "hidden"
        : "ml-2 font-mono text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100",
  );

  /* ---------- value helpers ---------------------------------------- */

  function asArray(): string[] {
    if (Array.isArray(value)) return value;
    if (typeof value === "string") return value === "" ? [] : [value];
    if (typeof value === "boolean") return [String(value)];
    return [];
  }

  function setSingle(next: string) {
    if (resolvedMultivalued) value = [next];
    else value = next;
  }

  function setIndex(i: number, next: string) {
    const arr = asArray().slice();
    arr[i] = next;
    value = arr;
  }

  function appendValue() {
    const arr = asArray().slice();
    arr.push("");
    value = arr;
  }

  function removeIndex(i: number) {
    const arr = asArray().slice();
    arr.splice(i, 1);
    value = arr;
  }

  function moveIndex(from: number, to: number) {
    const arr = asArray().slice();
    if (to < 0 || to >= arr.length) return;
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
    value = arr;
  }

  /* ---------- lang-value helpers ----------------------------------- */

  const langRows = $derived<LangValue[]>(toLangValues(value));

  function setLangValue(i: number, next: string) {
    const arr = langRows.slice();
    arr[i] = { ...(arr[i] ?? {}), value: next };
    if (arr.length === 0) arr.push({ value: next });
    value = resolvedMultivalued ? arr : (arr[0] as LangValue);
  }

  function setLangTag(i: number, tag: string) {
    const arr = langRows.slice();
    const lang = tag === "" ? undefined : tag;
    arr[i] = { ...(arr[i] ?? { value: "" }), lang };
    value = resolvedMultivalued ? arr : (arr[0] as LangValue);
  }

  function appendLangRow() {
    const arr = langRows.slice();
    arr.push({ value: "" });
    value = arr;
  }

  function removeLangRow(i: number) {
    const arr = langRows.slice();
    arr.splice(i, 1);
    value = arr;
  }

  function moveLangRow(from: number, to: number) {
    const arr = langRows.slice();
    if (to < 0 || to >= arr.length) return;
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
    value = arr;
  }

  /* ---------- widget selection ------------------------------------- */

  const inputType = $derived(
    resolvedAs === "link" || resolvedAs === "uri"
      ? "url"
      : resolvedAs === "date"
        ? "date"
        : resolvedAs === "number"
          ? "number"
          : "text",
  );

  /** Single, scalar editing path used by both single-valued fields
   *  and each row of a multivalued field. */
  type Row = { v: string; setter: (next: string) => void };

  const rows = $derived<Row[]>(
    resolvedMultivalued
      ? asArray().map((v, i) => ({ v, setter: (next: string) => setIndex(i, next) }))
      : [{ v: typeof value === "string" ? value : value === undefined ? "" : String(value), setter: setSingle }],
  );

  /* ---------- boolean special-case --------------------------------- */

  const boolValue = $derived<boolean>(
    typeof value === "boolean" ? value : value === "true" || value === "1",
  );
  function setBool(next: boolean) {
    value = next;
  }
</script>

<div class="group flex flex-col gap-1.5 {className}">
  <div class="flex items-baseline gap-2">
    <Label for={fieldId} class="text-sm font-medium text-foreground">
      {resolvedLabel}
      {#if required}
        <span class="text-destructive" aria-hidden="true">*</span>
        <span class="sr-only">(required)</span>
      {/if}
    </Label>
    {#if resolvedPredicate && rdfMode.value !== "off"}
      <Tooltip.Provider>
        <Tooltip.Root>
          <Tooltip.Trigger>
            {#snippet child({ props })}
              <Badge {...props} variant="outline" class={badgeClass}>
                {resolvedPredicate}
              </Badge>
            {/snippet}
          </Tooltip.Trigger>
          <Tooltip.Content>{resolvedDescription}</Tooltip.Content>
        </Tooltip.Root>
      </Tooltip.Provider>
    {/if}
  </div>

  {#if resolvedAs === "boolean"}
    <div class="flex items-center gap-2">
      <Switch
        id={fieldId}
        checked={boolValue}
        onCheckedChange={setBool}
        {disabled}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error ? "true" : undefined}
      />
      <span class="text-sm text-muted-foreground">{boolValue ? "On" : "Off"}</span>
    </div>
  {:else if resolvedAs === "enum"}
    {@const single = rows[0]}
    <Select.Root
      type="single"
      value={single?.v ?? ""}
      onValueChange={(v) => single?.setter(v ?? "")}
      {disabled}
    >
      <Select.Trigger
        id={fieldId}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error ? "true" : undefined}
      >
        {single?.v || "Select…"}
      </Select.Trigger>
      <Select.Content>
        {#each enumOptions as opt (opt.value)}
          <Select.Item value={opt.value}>{opt.label ?? opt.value}</Select.Item>
        {/each}
      </Select.Content>
    </Select.Root>
  {:else if resolvedAs === "resource" && resourceQuery}
    <ResourcePicker
      id={fieldId}
      ariaLabel={resolvedLabel}
      value={typeof value === "string" ? value : undefined}
      bind:selected={resourceSelected}
      query={resourceQuery}
      {disabled}
      onChange={(opt) => {
        value = opt?.iri ?? "";
      }}
    />
  {:else if resolvedAs === "lang"}
    <ul role="list" class="flex flex-col gap-2">
      {#each langRows as row, i (i)}
        <MultivaluedRow
          index={i}
          count={langRows.length}
          label={`${resolvedLabel} ${i + 1}`}
          {disabled}
          hideControls={!resolvedMultivalued}
          onRemove={resolvedMultivalued ? removeLangRow : undefined}
          onMoveUp={resolvedMultivalued ? (idx) => moveLangRow(idx, idx - 1) : undefined}
          onMoveDown={resolvedMultivalued ? (idx) => moveLangRow(idx, idx + 1) : undefined}
        >
          <div class="flex w-full items-center gap-2">
            {#if multiline}
              <Textarea
                id={i === 0 ? fieldId : `${fieldId}-${i}`}
                value={row.value}
                oninput={(e) => setLangValue(i, (e.currentTarget as HTMLTextAreaElement).value)}
                {disabled}
                {required}
                aria-describedby={error ? errorId : undefined}
                aria-invalid={error ? "true" : undefined}
                class="flex-1"
              />
            {:else}
              <Input
                id={i === 0 ? fieldId : `${fieldId}-${i}`}
                type="text"
                value={row.value}
                oninput={(e) => setLangValue(i, (e.currentTarget as HTMLInputElement).value)}
                {disabled}
                {required}
                aria-describedby={error ? errorId : undefined}
                aria-invalid={error ? "true" : undefined}
                class="flex-1"
              />
            {/if}
            <Select.Root
              type="single"
              value={row.lang ?? ""}
              onValueChange={(v) => setLangTag(i, v ?? "")}
              {disabled}
            >
              <Select.Trigger
                aria-label={`Language for ${resolvedLabel} ${i + 1}`}
                class="w-28 shrink-0"
              >
                {row.lang || "—"}
              </Select.Trigger>
              <Select.Content>
                {#each COMMON_LANGUAGES as lang (lang.code)}
                  <Select.Item value={lang.code}>{lang.label}</Select.Item>
                {/each}
              </Select.Content>
            </Select.Root>
          </div>
        </MultivaluedRow>
      {/each}
    </ul>
    {#if resolvedMultivalued}
      <Button
        type="button"
        variant="outline"
        size="sm"
        class="self-start"
        onclick={appendLangRow}
        {disabled}
      >
        <Plus class="mr-1 size-4" />
        Add {resolvedLabel.toLowerCase()}
      </Button>
    {/if}
  {:else}
    <ul role="list" class="flex flex-col gap-2">
      {#each rows as row, i (i)}
        <MultivaluedRow
          index={i}
          count={rows.length}
          label={`${resolvedLabel} ${i + 1}`}
          {disabled}
          hideControls={!resolvedMultivalued}
          onRemove={resolvedMultivalued ? removeIndex : undefined}
          onMoveUp={resolvedMultivalued ? (idx) => moveIndex(idx, idx - 1) : undefined}
          onMoveDown={resolvedMultivalued ? (idx) => moveIndex(idx, idx + 1) : undefined}
        >
          {#if resolvedAs === "text" && multiline}
            <Textarea
              id={i === 0 ? fieldId : `${fieldId}-${i}`}
              value={row.v}
              oninput={(e) => row.setter((e.currentTarget as HTMLTextAreaElement).value)}
              {disabled}
              {required}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={error ? "true" : undefined}
              class="w-full"
            />
          {:else}
            <Input
              id={i === 0 ? fieldId : `${fieldId}-${i}`}
              type={inputType}
              value={row.v}
              oninput={(e) => row.setter((e.currentTarget as HTMLInputElement).value)}
              {disabled}
              {required}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={error ? "true" : undefined}
              class="w-full"
            />
          {/if}
        </MultivaluedRow>
      {/each}
    </ul>
    {#if resolvedMultivalued}
      <Button
        type="button"
        variant="outline"
        size="sm"
        class="self-start"
        onclick={appendValue}
        {disabled}
      >
        <Plus class="mr-1 size-4" />
        Add {resolvedLabel.toLowerCase()}
      </Button>
    {/if}
  {/if}

  {#if error}
    <p id={errorId} role="alert" class="text-sm text-destructive">{error}</p>
  {/if}
</div>
