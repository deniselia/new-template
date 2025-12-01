export const schema = {
  title: "Female Partners slider",
  description: "Female Partners slider",
  type: "object",
  properties: {
    slides: {
      type: "array",
      title: "Dados da imagem e do texto no banner",
      items: {
        type: "object",
        title: "Item do slider",
        properties: {
          imageDesktop: {
            title: "imagem em desktop",
            type: "string",
            widget: {
              'ui:widget': 'image-uploader'
            },
            default: "#"
          },
          imageMobile: {
            title: "imagem em mobile",
            type: "string",
            widget: {
              'ui:widget': 'image-uploader'
            },
            default: "#"
          },
          link: {
            title: "Link para redirecionar o usuário no click",
            type: 'string',
            default: "#"
          },
          textSection: {
            type: "object",
            title: "Informações do texto",
            properties: {
              title: {
                type: "string",
                title: "Título",
                default: ""
              },
              subtitle: {
                type: "string",
                title: "Subtítulo",
                default: ""
              },
              description: {
                type: "string",
                title: "descrição",
                default: ""
              },
              button_text: {
                type: "string",
                title: "Texto do botão",
                default: ""
              },
            }
          }
        }
      }
    }
  }
}
