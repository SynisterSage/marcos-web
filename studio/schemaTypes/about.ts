import {defineField, defineType} from 'sanity'

export const about = defineType({
  name: 'about',
  title: 'About page',
  type: 'document',
  fields: [
    defineField({name: 'intro', title: 'Introduction', type: 'text', rows: 3}),
    defineField({name: 'practice', title: 'About my practice', type: 'array', of: [{type: 'block'}]}),
    defineField({name: 'experience', title: 'Exhibitions, awards, and other writing', type: 'array', of: [{type: 'block'}]}),
    defineField({name: 'image', title: 'About page image', type: 'image', options: {hotspot: true}}),
  ],
})
