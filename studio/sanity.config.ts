import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {vercelDeployTool} from 'sanity-plugin-vercel-deploy'
import {structureTool} from 'sanity/structure'
import {structure} from './lib/structure'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'comnarchitects',
  projectId: '6uk46kal',
  dataset: 'production',
  plugins: [
    structureTool({
      structure,
    }),
    visionTool(),
    vercelDeployTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})
