export const schema = {
  title: "Sustentabilidade section",
  description: "Conteúdos sustentabilidade",
  type: "object",
  properties: {
    title: {
      title: "Title",
      type: 'string',
      default: "Garantias de Sustentabilidade"
    },
    cards: {
      type: "array",
      title: "Grid section content",
      items: {
        type: "object",
        title: "Card content",
        properties: {
          icon: {
            title: "Icon card",
            type: "string",
            widget: {
              'ui:widget': 'image-uploader'
            },
            default: "#"
          },
          alt: {
            title: "Icon alt",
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
