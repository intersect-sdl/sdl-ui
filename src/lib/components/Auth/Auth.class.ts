import { writable, type Writable } from 'svelte/store';
import { User } from '$lib/components/User/User.class';
import Keycloak from 'keycloak-js';

//Template for loacl storage mapping
export type localStorageMapping = { access_token: string; refresh_token: string; exp: string };

export class Auth {
	//The actual keycloak connector
	private keycloak: any;
	//Used mapping
	private localStorageMapping: localStorageMapping;
	//This keeps track whether Auth and Role guards can call buildUser method
	public initialized = writable(false);

	//This class builds the actual User from access token
	public buildUser(): User {
		console.log('Auth.buildUser');

		let parsed = this.keycloak.tokenParsed;
		if (!parsed) {
			return null;
		}
		//If you also want the resource roles, just concat them here
		return new User(
			parsed['sub'],
			parsed['preferred_username'],
			parsed['given_name'],
			parsed['family_name'],
			parsed['realm_access']['roles']
		);
	}

	public constructor(config: {}, localStorageMapping?: localStorageMapping) {
		//Keycloak class is not defined, because we add that library into the template.html
		//@ts-ignore
		this.keycloak = new Keycloak(config);

		console.log('Auth constructor:', this.keycloak);

		this.initialized = writable(false);

		if (localStorageMapping) {
			this.localStorageMapping = localStorageMapping;
		} else {
			this.localStorageMapping = {
				access_token: 'access_token',
				refresh_token: 'refresh_token',
				exp: 'exp'
			};
		}

		//Check, if user is authenticated
		// if (localStorage.getItem(this.localStorageMapping.access_token) !== null) {
		// 	this.refresh();
		// }
	}

	public isInitialized() {
		return this.initialized;
	}

	//Makes the initialization process with given parameters
	private init(initParams: {}) {
		console.log("Auth.init")
		let authenticated = this.keycloak.init(initParams);
		if (authenticated) {
			localStorage.setItem(this.localStorageMapping.access_token, this.keycloak.token);
			localStorage.setItem(this.localStorageMapping.refresh_token, this.keycloak.refreshToken);
			//localStorage.setItem(this.localStorageMapping.exp, this.keycloak.tokenParsed['exp']);
			//Setting the update (refresh) of our token
			this.keycloak.updateToken(5).then((refreshed) => {
				if (refreshed) {
					localStorage.setItem(this.localStorageMapping.access_token, this.keycloak.token);
					localStorage.setItem(this.localStorageMapping.refresh_token, this.keycloak.refreshToken);
					localStorage.setItem(this.localStorageMapping.exp, this.keycloak.tokenParsed['exp']);
				}
			});
		}
		this.initialized.set(true);
		this.keycloak.onTokenExpired = () => {
			//Setting the update (refresh) of our token
			this.keycloak.updateToken(5).then((refreshed) => {
				if (refreshed) {
					localStorage.setItem(this.localStorageMapping.access_token, this.keycloak.token);
					localStorage.setItem(this.localStorageMapping.refresh_token, this.keycloak.refreshToken);
					//localStorage.setItem(this.localStorageMapping.exp, this.keycloak.tokenParsed['exp']);
				}
			});
		};
	}

	//This builds initial parameters and add the access token and refresh token.
	//You can also use the check-sso. More in official docs.
	private buildInitParams(
		onLoad: string = 'login-required',
		silentCheckSsoRedirectUri?: string
	): any {
		return {
			onLoad,
			token: localStorage.getItem(this.localStorageMapping.access_token),
			refreshToken: localStorage.getItem(this.localStorageMapping.refresh_token)
		};
	}

	public login() {
		this.init(this.buildInitParams());
	}

	public refresh() {
		this.init(this.buildInitParams());
	}

	public logout() {
		localStorage.removeItem(this.localStorageMapping.access_token);
		localStorage.removeItem(this.localStorageMapping.refresh_token);
		localStorage.removeItem(this.localStorageMapping.exp);
		this.keycloak.logout();
	}

	//Checks whether there is the back redirect from auth server
	public checkParams() {
		let params = new URL(document.location.href.replace('#', '&')).searchParams;

		if (params.get('state') && params.get('session_state') && params.get('code')) {
			this.init(this.buildInitParams());
		}
	}
}
