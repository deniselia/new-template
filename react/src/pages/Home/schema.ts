export const schema = {
  title: "Seções Home",
  description: "Seções Home",
  type: "object",
  properties: {
    initialBanners: {
      title: "Banners",
      type: "array",
      items: {
        properties: {
          img: {
            title: "imagem",
            type: "string",
            widget: {
              "ui:widget": "image-uploader"
            },
            default: "#"
          },
          link: {
            title: "link do banner",
            type: "string",
            default: " "
          }
        }
      }
    },
    middleBanner: {
      title: "Banner do meio da página",
      type: "object",
      properties: {
        link: {
          title: "Link do banner",
          type: "string"
        },
        desktop: {
          title: "Banner desktop",
          type: "object",
          properties: {
            img: {
              title: "imagem",
              type: "string",
              widget: {
                "ui:widget": "image-uploader"
              },
              default: "#"
            }
          }
        },
        mobilke: {
          title: "Banner mobile",
          type: "object",
          properties: {
            img: {
              title: "imagem",
              type: "string",
              widget: {
                "ui:widget": "image-uploader"
              },
              default: "#"
            }
          }
        }
      }
    }
  }
};
