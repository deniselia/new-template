export const schema = {
  type: 'object',
  title: "Formulario Fale Conosco",
  properties: {
    title: {
      title: "Título",
      type: "string",
      default: ""
    },
    text: {
      title: "Texto",
      type: "string",
      default: ""
    },
    contact_title: {
      title: "Título Contato",
      type: "string",
      default: ""
    },
    contacts: {
      title: "Contatos",
      type: "array",
      items: {
        type: "object",
        title: "Contato",
        properties: {
          img: {
            title: "Imagem",
            type: "string",
            widget: {
              'ui:widget': 'image-uploader'
            },
            default: ""
          },
          alt: {
            title: "Alt da Imagem",
            type: "string",
            default: ""
          },
          link: {
            title: "Link",
            type: "string",
            default: ""
          },
          title: {
            title: "Texto do contato",
            type: "string",
            default: ""
          },
          text: {
            title: "subtexto",
            type: "string",
            default: ""
          },
        }
      }
    }
  }
}
