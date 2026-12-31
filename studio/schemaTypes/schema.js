import createSchema from "part:@sanity/base/schema-creator";
import schemaTypes from "all:part:@sanity/base/schema-type";
import meta from "./meta";
import home from "./home";
import about from "./about";
import info from "./info";
import project from "./project";

export default createSchema({
  name: "default",
  types: schemaTypes.concat([meta, home, about, info, project]),
});
