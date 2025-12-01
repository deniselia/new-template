export const schema = {
  title: "Search Page",
  type: "object",
  properties: {
    banner: {
      type: "object",
      title: "Banner",
      properties: {
        img: {
          type: "string",
          title: "Banner",
          widget: {
            "ui:widget": "image-uploader"
          },
          default: ""
        },
        imgMobile: {
          type: "string",
          title: "Banner mobile",
          widget: {
            "ui:widget": "image-uploader"
          },
          default: ""
        },
        description: {
          title: "Descrição",
          type: "string",
          default: ""
        }
      }
    },
    shelfUnmissableOffersExists: {
      title: "Shelf de ofertas imperdiveis",
      type: "boolean",
      default: true
    },
    catalogText: {
      title: "Texto do catalogo",
      type: "string",
      default: ""
    }
  }
};
