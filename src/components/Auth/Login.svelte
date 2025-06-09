<script lang="ts">
    import Button from '../Button/Button.svelte';
    import { onMount } from 'svelte';
    import { authStore } from '$lib/components/Auth/Auth.store';
    import AuthGuard from '$lib/components/Auth/AuthGuard.svelte';
    import {Auth} from '$lib/components/Auth/Auth.class'
    let unsub;
    let auth: Auth | undefined;
    
    onMount(() => {
        unsub = authStore.subscribe(
            (a) => {
                console.log("subscribe to authStore", a)
                auth = a;
            }
        );
    });
    
    function login(){
        if(auth){
            auth.login();
        }
    }

    function logout(){
        if(auth){
            auth.logout();
        }
    }
    
    $: if(auth){ 
        auth.checkParams();
    };
    

</script>

<AuthGuard manual=true>
    <Button slot='authenticated' size="small" on:click={logout} label="Log out" />
    <Button slot="not_authenticated" size="small" on:click={login} label="Log in" />
</AuthGuard>
