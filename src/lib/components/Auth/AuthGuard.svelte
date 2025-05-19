<script lang="ts">
	import { onMount } from 'svelte';
	import { authStore } from '$lib/components/Auth/Auth.store';
    import { Auth } from '$lib/components/Auth/Auth.class'
    import { type Writable } from 'svelte/store';

	let auth: Auth | undefined;
	let unsub;
	let initialized: boolean;

    $: if(auth) {
        auth.initialized.subscribe(value => {
            console.log("AuthGuard -> initialized", value)
            initialized = value;
        });
    };

    //$: user = (initialized) && auth ? auth.buildUser() : null;
    $: user = (initialized) && auth ? true : null;
    export let manual = false;

    onMount(() => {
        unsub = authStore.subscribe(value => {
            auth = value;
        });
    });

</script>

{#if user && manual}
    <slot name="authenticated"></slot>
{:else if !user && manual}
    <slot name="not_authenticated"></slot>
{:else if user && !manual}
    <slot></slot>
{/if}