<script lang="ts">
	import Header from '$lib/components/molecules/Header/Header.svelte';
	import { type Project, ProjectStatus } from './Project';
	import { v4 as uuid4 } from 'uuid';

	let projects: Array<Project> = [
		{ id: uuid4(), name: 'Test Project 1', status: ProjectStatus.active },
		{ id: uuid4(), name: 'Test Project 2', status: ProjectStatus.active },
		{ id: uuid4(), name: 'Test Project 3', status: ProjectStatus.finished },
		{ id: uuid4(), name: 'Test Project 4', status: ProjectStatus.active },
		{ id: uuid4(), name: 'Test Project 5', status: ProjectStatus.active },
		{ id: uuid4(), name: 'Test Project 6', status: ProjectStatus.finished }
	];
</script>

<article>
	<Header />
	<h1>Projects:</h1>
	<div class="grid-container">
		{#each projects as project}
			<div class="grid-item"><a href="project/{project.id}">{project.name}</a></div>
			<div>{ProjectStatus[project.status]}</div>
		{/each}
	</div>
</article>

<style>
	.grid-container {
		display: grid;
		grid-template-columns: 250px 1fr;
	}
</style>
