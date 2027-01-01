import {BsBuilding} from 'react-icons/bs'

const photo = (name, title, description) => ({
  name,
  title,
  description,
  type: 'image',
  options: {hotspot: true},
  validation: (Rule) => Rule.required(),
  fields: [
    {
      name: 'alt',
      title: 'What the photo shows',
      type: 'string',
      description: 'A few words, for search engines and people who can’t see it',
      validation: (Rule) => Rule.required(),
    },
  ],
})

export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: BsBuilding,
  fields: [
    {name: 'title', type: 'string', validation: (Rule) => Rule.required()},
    {
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      description: 'Press Generate. Changing it later breaks links to the old address.',
      options: {source: 'title'},
      validation: (Rule) => Rule.required(),
    },
    {name: 'place', type: 'string', description: 'For example: Toronto', validation: (Rule) => Rule.required()},
    {name: 'subtitle', title: 'One-sentence subtitle', type: 'text', rows: 2, description: 'Shown under the title on the project page, and by Google'},
    photo('image', 'Main image', 'Used on the home page, the Residential page and at the top of the project page'),
    {
      name: 'video',
      title: 'Main video (optional)',
      type: 'file',
      options: {accept: 'video/mp4'},
      description: 'Plays over the main image, without sound. MP4, 10 to 15 seconds, under 5 MB. Keep the main image filled in.',
    },
    {
      name: 'stats',
      title: 'Project statistics',
      type: 'array',
      description: 'Add as many as you like and drag to reorder. Leave out any you don’t have.',
      of: [
        {
          type: 'object',
          name: 'stat',
          fields: [
            {name: 'label', type: 'string', description: 'For example: Area, Units, Year completed', validation: (Rule) => Rule.required()},
            {name: 'value', type: 'string', description: 'For example: 2,000 sf', validation: (Rule) => Rule.required()},
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        },
      ],
    },
    {
      name: 'sections',
      title: 'Photos and text',
      type: 'array',
      description: 'Down the project page, in order. Drag to reorder.',
      of: [
        {
          type: 'object',
          name: 'section',
          fields: [
            {
              name: 'layout',
              title: 'Photo size and side',
              type: 'string',
              initialValue: 'left-wide',
              options: {
                layout: 'radio',
                list: [
                  {title: 'Full width', value: 'full'},
                  {title: 'Left, large', value: 'left-wide'},
                  {title: 'Left, small', value: 'left-narrow'},
                  {title: 'Right, large', value: 'right-wide'},
                  {title: 'Right, small', value: 'right-narrow'},
                ],
              },
              validation: (Rule) => Rule.required(),
            },
            photo('image', 'Photo'),
            {name: 'text', title: 'Text beside it (optional)', type: 'text', rows: 8, description: 'Leave an empty line between paragraphs'},
          ],
          preview: {
            select: {title: 'image.alt', subtitle: 'text', media: 'image'},
          },
        },
      ],
    },
  ],
  preview: {select: {title: 'title', subtitle: 'place', media: 'image'}},
}
