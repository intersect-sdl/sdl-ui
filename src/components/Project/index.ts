// @index(['./**/*.ts','!./**/*stories.ts'], f => `export * from '${f.path}'`)
export * from './Project'
// @endindex

// @index('./**/*.svelte', f => `export { default as '${f.name}' } from '${f.path}${f.ext}'`)
export { default as 'ProjectPage' } from './ProjectPage.svelte'
// @endindex