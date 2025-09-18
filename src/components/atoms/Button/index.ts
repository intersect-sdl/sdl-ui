// @index(['./**/*.ts','!./**/*stories.ts'], f => `export * from '${f.path}'`)
export * from './Button.types'
// @endindex

// @index('./**/*.svelte', f => `export { default as ${f.name} } from '${f.path}${f.ext}'`)
export { default as Button } from './Button.svelte'
// @endindex
