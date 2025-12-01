const searchSectionSchema = {
  title: "Seção de busca",
  type: 'object',
  properties: {
    title: {
      type: 'string',
      title: "Título da seção barra de busca",
      default: ""
    }
  }
}

export const schema = {
  title: 'Seções Not Found',
  description: 'Seções Not Found',
  type: 'object',
  properties: {
    searchSection: searchSectionSchema
  }
}
