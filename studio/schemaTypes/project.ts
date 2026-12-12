import {defineField, defineType} from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Projects',
  type: 'document',
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'slug', title: 'URL name', type: 'slug', options: {source: 'title', maxLength: 96}, validation: (rule) => rule.required()}),
    defineField({name: 'image', title: 'Artwork image', type: 'image', options: {hotspot: true}, validation: (rule) => rule.required()}),
    defineField({name: 'medium', title: 'Medium', type: 'string', options: {list: ['Painting', 'Drawing', 'Collage', 'Ceramics']}, validation: (rule) => rule.required()}),
    defineField({name: 'year', title: 'Year', type: 'string'}),
    defineField({name: 'materials', title: 'Materials', type: 'string'}),
    defineField({name: 'dimensions', title: 'Dimensions', type: 'string', description: 'Include units, for example 16 × 20 in.'}),
    defineField({name: 'description', title: 'Description / alt text', type: 'text', rows: 3, validation: (rule) => rule.required()}),
    defineField({name: 'featured', title: 'Show on homepage', type: 'boolean', initialValue: false}),
    defineField({name: 'order', title: 'Display order', type: 'number', initialValue: 100}),
  ],
  preview: {select: {title: 'title', subtitle: 'medium', media: 'image'}},
})
