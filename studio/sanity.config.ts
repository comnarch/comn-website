import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {structure} from './lib/structure'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'COMN website',
  basePath: '/editor',
  projectId: '6uk46kal',
  dataset: 'production',
  plugins: [
    structureTool({
      structure,
    }),
  ],
  schema: {
    types: schemaTypes,
  },
})
