import { writable, type Writable } from 'svelte/store';
import { Auth } from '$lib/components/Auth/Auth.class'

export const authStore: Writable<Auth> | Writable<undefined> = writable(undefined);
