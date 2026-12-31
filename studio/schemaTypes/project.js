import {BsFileEarmark} from 'react-icons/bs'

const videoOrImage = (Rule) =>
  Rule.custom((field, context) =>
    context.document.videoUrl === undefined && field === undefined
      ? 'Either Video url or Image must have a value'
      : true,
  )

const project = {
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: BsFileEarmark,
  fields: [
    {
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      type: 'slug',
      description: 'The identifier to appear in the project detail page URL',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'subtitle',
      title: 'Subtitle',
      type: 'text',
      description: 'Text to appear below the title',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'year',
      title: 'Year',
      type: 'string',
      description: 'Optional year to be displayed on the project detail page',
    },
    {
      name: 'line',
      title: 'One-sentence subtitle',
      type: 'text',
      rows: 2,
      description: 'New site: appears under the title on the project page',
    },
    {
      name: 'stats',
      title: 'Project statistics',
      type: 'array',
      description: 'New site: add as many as you like and drag to reorder. Leave out any you don’t have.',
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
      name: 'mainLayout',
      title: 'Main layout',
      description: 'The layout for the main image in the list of projects on the home page',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'Left narrow', value: 'left-narrow'},
          {title: 'Right narrow', value: 'right-narrow'},
          {title: 'Left wide', value: 'left-wide'},
          {title: 'Right wide', value: 'right-wide'},
          {title: 'Full width', value: 'full-width'},
        ],
      },
    },
    {
      name: 'mainImage',
      title: 'Main image',
      description:
        'The main image displays at the top of each project page, and in the list of projects on the home page',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt text',
          validation: (Rule) => Rule.required(),
          options: {
            isHighlighted: true,
          },
        },
      ],
    },
    {
      name: 'mainVideo',
      title: 'Main video',
      description: 'The video to display over the main image',
      type: 'file',
      options: {
        accept: 'video/mp4',
      },
    },
    {
      name: 'sections',
      type: 'array',
      of: [
        {
          name: 'section',
          type: 'object',
          fields: [
            {
              name: 'layout',
              description: 'Where is the image positioned in this section?',
              type: 'string',
              options: {
                layout: 'radio',
                list: [
                  {title: 'Left narrow', value: 'left-narrow'},
                  {title: 'Right narrow', value: 'right-narrow'},
                  {title: 'Left wide', value: 'left-wide'},
                  {title: 'Right wide', value: 'right-wide'},
                  {title: 'Top wide', value: 'top-wide'},
                ],
              },
            },
            {
              name: 'image',
              type: 'image',
              fields: [
                {
                  name: 'alt',
                  type: 'string',
                  title: 'Alt text',
                  validation: (Rule) => Rule.required(),
                  options: {
                    isHighlighted: true,
                  },
                },
              ],
            },
            {
              name: 'text',
              type: 'array',
              of: [
                {
                  type: 'block',
                  styles: [
                    {title: 'Normal', value: 'normal'},
                    {title: 'Title', value: 'title'},
                  ],
                  lists: [],
                  marks: {
                    decorators: [],
                    annotations: [],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'subtitle',
      media: 'mainImage',
    },
  },
}

export default project
