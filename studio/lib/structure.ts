import {BsBuilding, BsGear, BsHouse, BsPerson} from 'react-icons/bs'
import {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Studio')
    .items([
      S.listItem()
        .id('meta')
        .title('Meta')
        .icon(BsGear)
        .child(S.document().id('meta').title('Meta').documentId('meta').schemaType('meta')),
      S.listItem()
        .id('home')
        .title('Home')
        .icon(BsHouse)
        .child(S.document().id('home').title('Home').documentId('home').schemaType('home')),
      S.documentTypeListItem('project').title('Project'),
      S.listItem()
        .id('commercialPage')
        .title('Commercial page')
        .icon(BsBuilding)
        .child(S.document().id('commercialPage').title('Commercial page').documentId('commercialPage').schemaType('commercialPage')),
      S.listItem()
        .id('studioPage')
        .title('Studio page')
        .icon(BsPerson)
        .child(S.document().id('studioPage').title('Studio page').documentId('eff930f6-d1ec-4195-b802-6b1e182df3a9').schemaType('info')),
      S.divider(),
      S.documentTypeListItem('info').title('Info pages (previous site)'),
    ])
