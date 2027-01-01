import {BsBriefcase, BsBuilding, BsHouse, BsPerson} from 'react-icons/bs'
import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) => {
  const page = (id: string, title: string, icon: any) =>
    S.listItem().id(id).title(title).icon(icon).child(S.document().id(id).title(title).documentId(id).schemaType(id))
  return S.list()
    .title('COMN website')
    .items([
      page('home', 'Home and project order', BsHouse),
      S.documentTypeListItem('project').title('Projects').icon(BsBuilding),
      page('commercialPage', 'Commercial page', BsBriefcase),
      page('studioPage', 'Studio page', BsPerson),
    ])
}
