import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'marcos-portfolio',
  title: 'Marcos A. DeJesus — Portfolio',
  projectId: 'seqsbm4f',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) => S.list().title('Content').items([
        S.documentTypeListItem('project').title('Projects'),
        S.listItem().title('About page').id('about-page').child(
          S.document().schemaType('about').documentId('about-marcos'),
        ),
      ]),
    }),
    visionTool(),
  ],
  schema: {types: schemaTypes},
  document: {
    newDocumentOptions: (previous) => previous.filter((item) => item.templateId !== 'about'),
    actions: (previous, context) => context.schemaType === 'about'
      ? previous.filter((item) => item.action !== 'delete' && item.action !== 'duplicate')
      : previous,
  },
})
