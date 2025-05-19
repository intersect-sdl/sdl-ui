<script lang="ts">
    import WorkspaceNavigation from './WorkspaceNavigation.svelte'
    import WorkspaceMenu from './WorkspaceMenu.svelte'

    import Expression from '$lib/components/Containers/Expression/Expression.svelte'
</script>

<!-- Workspace -->
<div class="workspace-layout">
    <WorkspaceMenu />
    <WorkspaceNavigation />
    <Expression />
</div>

<style>
    .workspace-layout {
    display: grid;
    gap: 2rem;
    grid-template-areas: "sidebar main toc";
    grid-template-columns: 15rem minmax(0,4fr) minmax(15rem, auto);
}
</style>