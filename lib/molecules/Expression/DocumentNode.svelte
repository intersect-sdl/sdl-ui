<script lang="ts">

</script>

<div class="ws-doc ws-doc-container ws-doc-container-menu">
    <div>+</div>
    <div>a</div>
    <div>+</div>
</div>
<div class="ws-doc ws-doc-container ws-doc-container-content">
    <slot></slot>
</div>

<style>
    .ws-doc-container {
		margin: 2px;
		padding: 2px;
		border: 1px solid;
		border-color: transparent;
	}
    .ws-doc-container-menu {
        position: absolute;
        width: 50px;
        border: 1px solid;
		border-radius: 5px;
		border-color: black;
    }
    .ws-doc-container-content {
        margin-left: 50px;
    }
	.ws-doc-container-content:hover {
		border: 1px solid;
		border-radius: 5px;
		border-color: black;
	}
</style>