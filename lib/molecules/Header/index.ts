// @index(['./**/*.ts','!./**/*stories.ts'], f => `export * from '${f.path}'`)

// @endindex

// @index('./**/*.svelte', f => `export { default as '${f.name}' } from '${f.path}${f.ext}'`)
export { default as 'Header' } from './Header.svelte'
// @endindex