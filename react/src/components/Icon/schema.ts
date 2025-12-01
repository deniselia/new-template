export const schema = {
  title: "Icone do Slider",
  description: "Icone do Slider",
  type: "object",
  properties: {
    image: {
      type: "object",
      title: "Dados do icone",
      properties: {
        url: {
          type: "string",
          title: "img",
          widget: {
            'ui:widget': 'image-uploader'
          },
          default: "#"
        },
        link: {
          type: "string",
          title: "link",
          default: "#"
        },
        title: {
          type: "string",
          title: "texto",
          default: ""
        }
      }
    }
  }
}
