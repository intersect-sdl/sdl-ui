// @index(['./**/*.ts','!./**/*stories.ts'], f => `export * from '${f.path}'`)
export * from './User.class'
// @endindex

// @index('./**/*.svelte', f => `export { default as '${f.name}' } from '${f.path}${f.ext}'`)
export { default as 'User.state' } from './User.state.svelte'
export { default as 'User' } from './User.svelte'
// @endindex