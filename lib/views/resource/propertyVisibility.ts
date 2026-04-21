import { getContext, setContext } from "svelte";

/**
 * Tracks whether any nested `<PropertyDisplay>` actually rendered
 * content, so containers (e.g. `<RareProperties>`) can hide
 * themselves when every child would be empty.
 *
 * The provider exposes a reactive `count` accessor; the consumer
 * decides what to do when it falls to zero.
 */
export interface PropertyVisibility {
  notify(rendered: boolean): void;
  /** Reactive accessor. Implementations use a `$state` rune. */
  get count(): number;
}

const KEY = Symbol("sdl-ui:property-visibility");

export function setPropertyVisibility(store: PropertyVisibility): void {
  setContext(KEY, store);
}

export function getPropertyVisibility(): PropertyVisibility | undefined {
  return getContext<PropertyVisibility | undefined>(KEY);
}
