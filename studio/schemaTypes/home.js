import {BsHouse} from 'react-icons/bs'

export default {
  name: 'home',
  title: 'Home and project order',
  type: 'document',
  icon: BsHouse,
  fields: [
    {
      name: 'featured',
      title: 'Featured on the home page',
      description: 'Three projects, in order',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'project'}]}],
      validation: (Rule) => Rule.length(3).unique(),
    },
    {
      name: 'projects',
      title: 'All projects, in order',
      description: 'A project appears on the site only when it is in this list. Drag to reorder.',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'project'}]}],
      validation: (Rule) => Rule.required().unique(),
    },
  ],
  preview: {prepare: () => ({title: 'Home and project order'})},
}
