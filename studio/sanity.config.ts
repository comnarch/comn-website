import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {structure} from './lib/structure'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'COMN website',
  projectId: 'emw1jnbv',
  dataset: 'production',
  plugins: [
    structureTool({
      structure,
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (all) => all.filter((t) => t.schemaType === 'project'),
  },
  document: {
    /* the pages are one of a kind: edit and publish, never delete or copy */
    actions: (all, {schemaType}) =>
      schemaType === 'project' ? all : all.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action)),
  },
})
