<script lang="ts">
  import "$lib/components/components.css";
  import { onMount } from "svelte";
  import Menu from "../Menu/Menu.svelte";
  import Logo from "$lib/assets/logo-light.svg";

  // import { authStore } from '$lib/components/Auth/Auth.store';
  // import { Auth } from '$lib/components/Auth/Auth.class';
  // import Login from '$lib/components/Auth/Login.svelte';

  onMount(() => {
    let auth: Auth = new Auth({
      url: "http://localhost/auth",
      realm: "ACL",
      clientId: "acl-frontend",
    });
    authStore.set(auth);
  });
  let headerClass = "z-60 sticky top-0 border-b border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900";
</script>

<header class={headerClass}>
  <div class="bg-header w-full pl-4 pt-[20px]">
    <div class="w-full"><a href="/"><img src={Logo} alt="Oak Ridge National Laboratory" width="150px" height="38px" /></a></div>
  </div>
  <!-- <Menu /> -->
</header>
