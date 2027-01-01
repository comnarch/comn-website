import {BsPerson} from 'react-icons/bs'

const studioPage = {
  name: 'studioPage',
  title: 'Studio page',
  type: 'document',
  icon: BsPerson,
  fields: [
    {name: 'heading', type: 'text', rows: 4, description: 'Also shown on the home page'},
    {name: 'text', type: 'text', rows: 3},
    {name: 'image', type: 'image', options: {hotspot: true}, fields: [{name: 'alt', title: 'Alt text', type: 'string'}]},
    {
      name: 'team',
      type: 'array',
      of: [{type: 'object', name: 'person', fields: [{name: 'name', type: 'string'}, {name: 'role', type: 'string'}]}],
    },
    {
      name: 'press',
      title: 'Awards and publications',
      description: 'Newest first. The first five also appear on the home page',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'item',
          fields: [
            {name: 'source', title: 'Publication or award, with the year', type: 'string'},
            {name: 'title', type: 'string'},
            {name: 'url', title: 'Link', type: 'url'},
          ],
          preview: {select: {title: 'source', subtitle: 'title'}},
        },
      ],
    },
  ],
  preview: {prepare: () => ({title: 'Studio page'})},
}

export default studioPage
