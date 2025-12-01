export const schema = {
  title: "Página sobre a marca",
  type: "object",
  properties: {
    intro: {
      title: "Nosso propósito",
      type: "object",
      properties: {
        title: {
          title: "Título de introdução",
          type: "string",
          default: "Nosso propósito"
        },
        description: {
          title: "Descrição introdução",
          type: "string",
          default:
            "A Mahogany está presente em todo o Brasil e se expandindo na América Latina com a missão de transformar vidas através de sensações e resultados proporcionados por seus 250 produtos disponíveis em mais de 200 franquias, com milhares de consultoras e também em sua loja virtual."
        }
      }
    },

    banners: {
      title: "Banners e textos",
      type: "array",
      items: {
        title: "Banner",
        type: "object",
        properties: {
          banner: {
            title: "Img Banner",
            type: "string",
            widget: {
              "ui:widget": "image-uploader"
            },
            default: ""
          },
          title: {
            title: "Título da seção",
            type: "string",
            default: ""
          },
          text: {
            title: "Texto da seção",
            type: "string",
            default: ""
          },
          alt: {
            title: "Alt Banner",
            type: "string",
            default: ""
          }
        }
      }
    }
  }
};
