import { BsHouse } from "react-icons/bs";

const home = {
  name: "home",
  title: "Home",
  type: "document",
  icon: BsHouse,
  fields: [
    {
      name: "projects",
      title: "Projects",
      type: "array",
      of: [
        {
          type: "reference",
          name: "project",
          title: "Project",
          to: [{ type: "project" }],
          validation: Rule => Rule.required()
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: "featured",
      title: "Featured on the home page",
      description: "New site: the three projects on the home page, in order",
      type: "array",
      of: [{ type: "reference", to: [{ type: "project" }] }],
      validation: (Rule) => Rule.max(3).unique(),
    },
  ],
  preview: {
    prepare() {
      return {title: "Home"}
    }
  }
};

export default home;
