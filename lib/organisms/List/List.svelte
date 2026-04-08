<script lang="ts">
    import './list.css'
    import ListItem from './ListItem.svelte'
    
    export let listHeader: string | undefined = undefined;
    export let listData: any[string] | undefined = undefined;

    export let inline: boolean = false;

    $: mode = inline ? 'acl-list--horizontal' : '';
</script>
 
<ul
    class={['acl-list', mode].join(' ')}
>
    {#if listHeader != undefined}
    <lh><h1>{listHeader}</h1></lh>
    {/if}
    {#each listData as item}
    <ListItem item={item}/>
    {/each}
</ul>