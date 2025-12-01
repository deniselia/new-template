export const schema = {
  title: "Header",
  description: "Header tennisbar",
  type: "object",
  properties: {
    shippingText: {
      title: "Desconto no frete",
      type: "string",
      default: ""
    },
    shippingTextLink: {
      title: "Link Desconto no frete",
      type: "string",
      default: "#"
    },
    infos: {
      type: "object",
      title: "links",
      properties: {
        whatsappLink: {
          title: "Link para redirecionar para o whatsapp da loja",
          type: "string",
          default: "#"
        },
        moreLinks: {
          title: "Mais itens",
          type: "array",
          items: {
            title: "Item",
            type: "object",
            properties: {
              icon: {
                title: "banner mobile",
                type: "string",
                widget: {
                  "ui:widget": "image-uploader"
                },
                default: "#"
              },
              iconBlack: {
                title: "banner mobile",
                type: "string",
                widget: {
                  "ui:widget": "image-uploader"
                },
                default: "#"
              },
              link: {
                title: "banner mobile",
                type: "string",
                default: "#"
              }
            }
          }
        }
      }
    }
  }
};
