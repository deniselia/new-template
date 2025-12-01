export const schema = {
  title: "Grid section",
  description: "Conteúdos grid",
  type: "object",
  properties: {
    cards: {
      type: "array",
      title: "Grid section content",
      items: {
        type: "object",
        title: "Card content",
        properties: {
          banner: {
            title: "Banner card",
            type: "string",
            widget: {
              'ui:widget': 'image-uploader'
            },
            default: "#"
          },
          title: {
            title: "Card title",
            type: 'string',
            default: "#"
          },
          description: {
            title: "Card description",
            type: 'string',
            default: "#"
          }
        }
      }
    }
  }
}
