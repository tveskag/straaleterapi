import { useState } from "nuxt/app"

export const useCollection = (path: string) =>
  useState<{name: string, prefix: string, lang: string, first: string}>
  ('collection', () => getCollection(path))
