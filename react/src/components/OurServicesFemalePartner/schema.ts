export const schema = {
  title: "Services section",
  description: "Content Services",
  type: "object",
  properties: {
    title: {
      title: "Title section",
      type: 'string',
      default: "#"
    },
    cards: {
      type: "array",
      title: "Cards section content",
      items: {
        type: "object",
        title: "Cards info",
        properties: {
          icon: {
            title: "Card icon",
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
