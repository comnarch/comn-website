import { BsGear } from "react-icons/bs";

const meta = {
  name: "meta",
  title: "Meta",
  type: "document",
  icon: BsGear,
  fields: [
    {
      name: "url",
      type: "url",
      title: "URL",
      description: "The production URL for the site",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "title",
      type: "string",
      description:
        "The text that appears in the browser tab and in search engines and social media",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "description",
      type: "text",
      description:
        "The text that appears beneath the title in search engines and social media",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "image",
      type: "image",
      description: "The image that appears in social media",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "footer",
      type: "string",
      description: "The text that appears in the footer of every page",
      validation: (Rule) => Rule.required(),
    },
  ],
};

export default meta;
