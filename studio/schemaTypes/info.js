import {
  BsInfoCircle,
  BsLink45Deg,
  BsPerson,
  BsCardList,
  BsTrophy,
  BsList,
  BsTextarea,
} from "react-icons/bs";

const ArraySection = ({ name, title, icon, of }) => {
  return {
    name,
    title,
    icon,
    type: "object",
    preview: {
      prepare() {
        return { title };
      },
    },
    fields: [
      {
        title: "Items",
        name: "items",
        type: "array",
        of,
      },
    ],
  };
};

const PublicationsSection = ArraySection({
  name: "publications",
  title: "Awards & Publications",
  type: "object",
  icon: BsTrophy,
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
});

const StudioSection = ArraySection({
  title: "Studio Section",
  name: "studio",
  icon: BsPerson,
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
});

const ContactSection = {
  name: "contact",
  title: "Contact Section",
  type: "object",
  icon: BsCardList,
  preview: {
    prepare: () => ({ title: "Contact Section" }),
  },
  fields: [
    {
      name: "email",
      title: "Email",
      type: "string",
    },
    {
      name: "address",
      type: "text",
      title: "Address",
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

const DropdownSection = {
  name: "dropdown",
  title: "Dropdown Section",
  type: "object",
  icon: BsList,
  preview: {
    prepare: () => ({ title: "Dropdown Section" }),
  },
  fields: [
    {
      name: "text",
      title: "Header Text",
      type: "text",
    },
    {
      name: "title",
      title: "Dropdown Title",
      type: "string",
    },
    {
      name: "items",
      title: "Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "title",
              type: "string",
            },
            {
              name: "content",
              type: "text",
            },
          ],
        },
      ],
    },
  ],
};

const TextSection = {
  name: "text-section",
  title: "Text Section",
  type: "object",
  icon: BsTextarea,
  preview: {
    prepare: () => ({ title: "Text Section" }),
  },
  fields: [
    {
      name: "content",
      title: "Content",
      type: "text",
    },
  ],
};

const ImageGridSection = {
  name: "image-grid",
  title: "Image Grid Section",
  type: "object",
  icon: BsList,
  preview: {
    prepare: () => ({ title: "Image Grid Section" }),
  },
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "images",
      title: "Images",
      type: "array",
      of: [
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
        },
      ],
    },
  ],
};

const about = {
  name: "info",
  title: "Info Page",
  type: "document",
  icon: BsInfoCircle,
  fields: [
    {
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "header",
      title: "Header Text",
      type: "string",
    },
    {
      name: "subtitle",
      type: "string",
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
      name: "wideLayout",
      title: "Wide Layout",
      type: "boolean",
      default: false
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
      name: "sections",
      type: "array",
      of: [
        PublicationsSection,
        StudioSection,
        ContactSection,
        DropdownSection,
        ImageGridSection,
        TextSection,
      ],
    },
  ],
  initialValue: {
    widLayout: false
  }
};

export default about;
