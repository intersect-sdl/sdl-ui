<script lang="ts">
  import "$lib/components.css";
  import { onMount } from "svelte";
  import * as NavigationMenu from "$lib/components/ui/navigation-menu/index.js";
  import Logo from "$lib/assets/logo-light.svg";

  // import { authStore } from '$lib/Auth/Auth.store';
  // import { Auth } from '$lib/Auth/Auth.class';
  // import Login from '$lib/Auth/Login.svelte';

  onMount(() => {
    // Storybook/tests run without the ACL auth runtime.
    if (typeof globalThis === "undefined") return;
    const maybeAuth = (globalThis as { Auth?: unknown }).Auth;
    const maybeAuthStore = (globalThis as { authStore?: { set?: (v: unknown) => void } }).authStore;
    if (typeof maybeAuth !== "function" || typeof maybeAuthStore?.set !== "function") return;

    const AuthCtor = maybeAuth as new (opts: { url: string; realm: string; clientId: string }) => unknown;
    const auth = new AuthCtor({
      url: "http://localhost/auth",
      realm: "ACL",
      clientId: "acl-frontend",
    });
    maybeAuthStore.set(auth);
  });
  let headerClass = "z-60 sticky top-0 border-b border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900";
</script>

<header class={headerClass}>
  <div class="bg-header w-full pl-4 pt-[20px]">
    <div class="w-full"><a href="/"><img src={Logo} alt="Oak Ridge National Laboratory" width="150px" height="38px" /></a></div>
  </div>
  <NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Item One</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link>Link</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
</header>
