<script lang="ts">
    import '$lib/components/components.css';
    import type { Snippet } from 'svelte';

    interface Props {
        logo?: string;
        controls?: Snippet<[any]>;
        navItems?: string[];
        footerContent?: string;
        class?: string;
        position?: 'left' | 'right';
    }

    let {
        logo = 'Logo',
        controls = null,
        navItems = ['Home', 'About', 'Services', 'Contact'],
        footerContent = '© 2024 Company Name',
        class: className = '',
        position = 'left' // 'left' or 'right'
    } = $props();

    let asideClass = "bg-gray-50 w-80";
    let positionClass = $derived.by(() => (position === 'left' ? 'ml-0' : 'mr-0'));
</script>

<!-- Nav item snippet -->

<aside class={[{class: className}, asideClass, positionClass]}>
    <!-- Logo container -->
    {#if logo}
    <div class="p-2">
        <!-- Logo -->
        <h1>{logo}</h1>
    </div>
    {/if}
    <!-- Controls -->
    {#if controls}
    <div class="">
        <!-- Control elements -->
        {@render controls()}
    </div>
    {/if}
    <!-- Navigation container -->
    <nav class="">
        <ul class="flex flex-col gap-0 p-0 m-0">
            {#each navItems as item}
            <li class="m-0 p-2 bg-nav-item w-full hover:border-r border-primary-300">
                <a href="#" class="w-full flex">{item}</a>
            </li>
            {/each}
        </ul>
    </nav>
    <!-- Footer container -->
    {#if footerContent}
    <div class="">
        <!-- Footer content -->
    </div>
    {/if}
</aside>