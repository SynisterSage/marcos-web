import {defineField, defineType} from 'sanity'

export const about = defineType({
  name: 'about',
  title: 'About page',
  type: 'document',
  fields: [
    defineField({name: 'intro', title: 'Introduction', type: 'text', rows: 3}),
    defineField({name: 'practice', title: 'Writing beside the image', type: 'array', of: [{type: 'block'}]}),
    defineField({name: 'experience', title: 'A little about my practice', type: 'array', of: [{type: 'block'}]}),
    defineField({name: 'image', title: 'About page image', type: 'image', options: {hotspot: true}}),
  ],
  preview: {prepare: () => ({title: 'About page'})},
})
