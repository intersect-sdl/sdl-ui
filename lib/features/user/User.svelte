<script lang="ts"> 
    interface User {
        status: boolean;
        user?: {
        name: string;
        email: string;
        idToken: string;
        accessToken: string;
        refreshToken: string;
      };
    }

	let {
		data = { status: false, user: undefined },
		idToken = '',
		accessToken = '',
		refreshToken = ''
	}: { data?: User; idToken?: string; accessToken?: string; refreshToken?: string } = $props();
	import { Button } from "$lib/components/ui/button/index.js";
	import { jwtDecode } from 'jwt-decode';
	import { onMount } from 'svelte';

	function stringifyToken(token: string) {
		if (!token) return '';
		return JSON.stringify(jwtDecode(token), null, 2);
	}

	onMount(() => {
		if (data && data.user && data.status) {
			idToken = stringifyToken(data.user.idToken);
			accessToken = stringifyToken(data.user.accessToken);
			refreshToken = stringifyToken(data.user.refreshToken);
		}
	});
</script>

<div>
	<div class="pb-8 text-xl italic">Your current status is:</div>
	{#if data.status}
		<div>
			<div class="text-p2blue-700 mb-2 text-2xl">Authenticated</div>
			<div class="text-p2blue-700 text-md mb-6">
				<div>{data.user?.email}</div>
				<div>{data.user?.name}</div>
			</div>
			<Button variant="primary" size="sm">Log out</Button>

			<div>
				<div class="mt-4 text-left">
					<div class="mt-2">
						<label for="accessToken" class="block text-sm font-semibold leading-6 text-gray-900">
							Access Token
						</label>

						<textarea
							rows="6"
							name="accessToken"
							id="accessToken"
							class="block w-full rounded-md border-0 bg-purple-200/50 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
							bind:value={accessToken}
						></textarea>
					</div>
					<div class="mt-2">
						<label for="idToken" class="block text-sm font-semibold leading-6 text-gray-900">
							Id Token
						</label>

						<textarea
							rows="6"
							name="idToken"
							id="idToken"
							class="block w-full rounded-md border-0 bg-purple-200/50 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
							bind:value={idToken}
						></textarea>
					</div>
					<div class="mt-2">
						<label for="refreshToken" class="block text-sm font-semibold leading-6 text-gray-900">
							Refresh Token
						</label>

						<textarea
							rows="6"
							name="refreshToken"
							id="refreshToken"
							class="block w-full rounded-md border-0 bg-purple-200/50 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
							bind:value={refreshToken}
						></textarea>
					</div>
				</div>
			</div>
		</div>
	{:else}
		<div>
			<div class="text-p2blue-700 mb-6 text-2xl">Not authenticated.</div>
			<Button variant="primary" size="sm">Log in</Button>
		</div>
	{/if}
</div>
