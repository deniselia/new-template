export const schema = {
  title: "Banner Top Institutional",
  description: "Banner inicial da página institucinal",
  type: "object",
  properties: {
    bannerTop: {
      type: "object",
      title: "Banner content",
      properties: {
        title: {
          title: "Title banner",
          type: "string",
          default: "",
        },
        url: {
          title: "banner desktop",
          type: "string",
          widget: {
            'ui:widget': 'image-uploader'
          },
          default: "#"
        },
        mobileUrl: {
          title: "banner mobile",
          type: "string",
          widget: {
            'ui:widget': 'image-uploader'
          },
          default: "#"
        },
        alt: {
          title: "texto alternativo",
          type: "string",
          default: "",
          description: 'Texto breve que descreva a imagem, importante para acessibilidade',
        }
      }
    }
  }
}
