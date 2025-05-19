<script lang="ts">
	import './header.css';
	import { onMount } from 'svelte'
	import Menu from '../Menu/Menu.svelte';
	import Logo from '$lib/assets/logo.svg';

	import { authStore } from '$lib/components/Auth/Auth.store';
	import { Auth } from '$lib/components/Auth/Auth.class';
	import Login from '$lib/components/Auth/Login.svelte';

	onMount(() => {
		let auth: Auth = new Auth({
			url: "http://localhost/auth",
			realm: "ACL",
			clientId: "acl-frontend",
		});
		authStore.set(auth)
	});
</script>

<header class="acl-header">
	<a href="/"><img src={Logo} alt="Oak Ridge National Laboratory" /></a>
	<Menu />
	<div style="flex-grow: 5;"></div>
	<Login />
</header>
