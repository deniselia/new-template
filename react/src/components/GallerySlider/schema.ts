export const schema = {
  title: "Banner do slider",
  description: "Banner do Slider Bottom",
  type: "object",
  properties: {
    banner: {
      type: "object",
      title: "Dados do banner",
      properties: {
        url: {
          type: "string",
          widget: {
            'ui:widget': 'image-uploader'
          },
          default: "#"
        },
        mobileUrl: {
          type: "string",
          widget: {
            'ui:widget': 'image-uploader'
          },
          default: "#"
        },
        alt: {
          type: "string",
          default: "",
          description: 'Texto breve que descreva a imagem, importante para acessibilidade',
        }
      }
    }
  }
}
