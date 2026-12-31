import {BsBuilding} from 'react-icons/bs'

const paragraphs = (name, title) => ({name, title, type: 'array', of: [{type: 'text', rows: 4}]})

const commercialPage = {
  name: 'commercialPage',
  title: 'Commercial page',
  type: 'document',
  icon: BsBuilding,
  fields: [
    {name: 'heading', type: 'text', rows: 4},
    {
      name: 'expertise',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'service',
          fields: [
            {name: 'title', type: 'string'},
            {name: 'text', type: 'text', rows: 5},
            {name: 'items', title: 'Ticked items', type: 'array', of: [{type: 'string'}]},
            {
              name: 'drawing',
              type: 'string',
              options: {
                list: [
                  {title: 'Fire separations', value: 'fire'},
                  {title: 'Public corridors', value: 'corridor'},
                  {title: 'Feasibility studies', value: 'feasibility'},
                  {title: 'Building envelope', value: 'envelope'},
                ],
              },
            },
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        },
      ],
    },
    {name: 'clientsIntro', title: 'Clients introduction', type: 'text', rows: 4},
    {name: 'clients', type: 'array', of: [{type: 'string'}]},
    {name: 'faqHeading', title: 'Questions heading', type: 'text', rows: 2},
    {name: 'faqChecked', title: 'Answers last checked', type: 'string', description: 'For example: December 31, 2026'},
    {
      name: 'faq',
      title: 'Common questions',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'question',
          fields: [
            {name: 'question', type: 'string', validation: (Rule) => Rule.required()},
            paragraphs('answer', 'Answer'),
            {name: 'list', title: 'Bulleted list (optional)', type: 'array', of: [{type: 'string'}]},
            paragraphs('after', 'Text after the list (optional)'),
            {
              name: 'sources',
              type: 'array',
              of: [{type: 'object', name: 'source', fields: [{name: 'label', type: 'string'}, {name: 'url', type: 'url'}]}],
            },
          ],
        },
      ],
    },
  ],
  preview: {prepare: () => ({title: 'Commercial page'})},
}

export default commercialPage
