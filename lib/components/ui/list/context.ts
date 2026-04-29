import { getContext, setContext } from "svelte";

const LIST_CONTEXT_KEY = Symbol("@sdl/ui/list");

export interface ListContextValue {
  variant?: "default" | "outline" | "muted";
  size?: "default" | "sm" | "xs";
}

export function setListContext(value: ListContextValue): void {
  setContext(LIST_CONTEXT_KEY, value);
}

export function getListContext(): ListContextValue | undefined {
  return getContext(LIST_CONTEXT_KEY);
}
