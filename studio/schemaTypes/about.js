import {  BsInfoCircle, BsLink45Deg, BsPerson } from "react-icons/bs";

const about = {
  name: "about",
  title: "About",
  type: "document",
  icon: BsInfoCircle,
  fields: [
    {
      name: "title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      type: "slug",
      description: "The address for this page (e.g. `about`, `commercial`)",
      options: {
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "subtitle",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "image",
      type: "image",
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alt text",
          validation: (Rule) => Rule.required(),
          options: {
            isHighlighted: true,
          },
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: "video",
      title: "Video",
      description: "The video to display over the main image",
      type: "file",
      options: {
        accept: "video/mp4",
      },
    },
    {
      name: "publications",
      title: "Awards & Publications",
      type: "array",
      of: [
        {
          type: "object",
          icon: BsLink45Deg,
          title: "Publication",
          fields: [
            {
              name: "title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "subtitle",
              type: "string",
            },
            {
              name: "href",
              title: "URL",
              type: "url",
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: "studio",
      type: "array",
      of: [
        {
          type: "object",
          title: "Person",
          icon: BsPerson,
          fields: [
            {
              name: "name",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "role",
              type: "string",
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "address",
      title: "Address",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required(),
    },
    {
      name: "links",
      title: "Links",
      type: "array",
      of: [
        {
          type: "object",
          icon: BsLink45Deg,
          fields: [
            {
              name: "label",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "href",
              title: "URL",
              type: "url",
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
    },
  ],
};

export default about;
