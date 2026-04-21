import { getContext, setContext } from "svelte";

export type RdfMode = "hover" | "always" | "off";

export interface RdfModeStore {
  /** Reactive accessor for the current mode. */
  get value(): RdfMode;
  set(mode: RdfMode): void;
  cycle(): void;
}

const KEY = Symbol("sdl-ui:rdf-mode");

export function setRdfMode(store: RdfModeStore): void {
  setContext(KEY, store);
}

/**
 * Read the current RDF predicate display mode from context. Returns a
 * frozen default store when no provider is mounted, so consumers
 * always have something to call.
 */
export function getRdfMode(): RdfModeStore {
  const found = getContext<RdfModeStore | undefined>(KEY);
  if (found) return found;
  return {
    get value(): RdfMode {
      return "hover";
    },
    set: () => {},
    cycle: () => {},
  };
}

export function nextMode(mode: RdfMode): RdfMode {
  if (mode === "hover") return "always";
  if (mode === "always") return "off";
  return "hover";
}
