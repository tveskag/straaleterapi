import { defineCollection, defineContentConfig, property } from '@nuxt/content'
import { z } from 'zod/v4'
import { StandardSchemaV1 } from 'zod/v4/core/standard-schema.cjs'

const contentSchema = z.object({
  title: z.string(),
})

const inheritSchema = (component: string) => property(z.object({})).inherit(`app/components/${component}`)

const contentIndex = [
  //{columns: ['navOrder'], unique: true}
]
const newsIndex = [
  {columns: ['date']}
]
const peopleIndex = [
  {columns: ['id']}
]
const publicationIndex = [
  {columns: ['date']}
]

const createCollection = (type: 'data' | 'page') => (schema: StandardSchemaV1) => (source: {
  include: string,
  prefix?: string,
  exclude?: string[]
}) => defineCollection({
    type,
    schema,
    source,
    /*
    source: {
      repository: {
        url: 'https://github.com/asgerviggo/DCCC-content.git',
        branch: 'main',
      },
      ...source,
    },
    */
  })
const createPageCollection = createCollection('page')

export default defineContentConfig({
  collections: {
    dccc: {
      indexes: contentIndex,
      ...createPageCollection(contentSchema)({
        include: 'dccc/**/*.md',
        prefix: '/',
      }), 
    },
    dccc_en: {
      indexes: contentIndex,
      ...createPageCollection(contentSchema)({
        include: 'dccc-en/**/*.md',
        prefix: '/en',
      }), 
    },
    aim: {
      indexes: contentIndex,
      ...createPageCollection(contentSchema)({
        include: 'aim/**/*.md',
        prefix: '/aim',
      }), 
    },
    aim_en: {
      indexes: contentIndex,
      ...createPageCollection(contentSchema)({
        include: 'aim-en/**/*.md',
        prefix: '/aim/en',
      }), 
    },
    cms: {
      ...createCollection('data')(inheritSchema('Footer.vue'))({
        include: 'db/cms/*.yml',
      })
    },
    news: {
      indexes: newsIndex,
      ...createCollection('data')(inheritSchema('News.vue'))({
        include: 'db/news/*.md',
      })
    },
    people: {
      indexes: peopleIndex,
      ...createCollection('data')(inheritSchema('Person.vue'))({
        include: 'db/people/*.md',
      })
    },
    publications: {
      indexes: publicationIndex,
      ...createCollection('data')(inheritSchema('Publication.vue'))({
        include: 'db/publications/*.md',
      })
    },
  }
})
