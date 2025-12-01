export const imageTypeSchema = {
  type: "object",
  title: "Dados da image e do texto no banner",
  properties: {
    url: {
      title: "imagem em desktop",
      type: "string",
      widget: {
        'ui:widget': 'image-uploader'
      },
      default: "#"
    },
    mobileUrl:{
      title: "imagem em mobile",
      type: "string",
      widget: {
        'ui:widget': 'image-uploader'
      },
      default: "#"
    },
    title: {
      title: "titulo da imagem",
      type: "string",
      default: ""
    },
    description: {
      title: "descrição da imagem",
      type: "string",
      default: ""
    },
    button_text: {
      title: "Texto do botão",
      description: "Caso não coloque nada, o botão não aparecerá em tela",
      type: "string",
      default: ""
    },
    link: {
      title: "Link para redirecionar o usuário",
      type: "string",
      default: "#"
    },
    desktopTextPosition: {
      title: "Posicionamento do texto da imagem em desktop",
      description: "Posicionamento do texto da imagem em desktop",
      type: "object",
      properties: {
        horizontal: {
          title: "Posicionamento HORIZONTAL em desktop",
          description: "Valores: left, center e right",
          type: "string",
          enum: ["left", "center", "right"],
          default: "center"
        },
        vertical: {
          title: "Posicionamento VERTICAL em desktop",
          description: "Valores: bottom, center e top",
          enum: ["bottom", "center", "top"],
          type: "string",
          default: "center"
        }
      }
    },
    mobileTextPosition: {
      title: "Posicionamento do texto da imagem em mobile",
      description: "Posicionamento do texto da imagem em mobile",
      type: "object",
      properties: {
        horizontal: {
          title: "Posicionamento HORIZONTAL em mobile",
          description: "Valores: left, center e right",
          type: "string",
          enum: ["left", "center", "right"],
          default: "center"
        },
        vertical: {
          title: "Posicionamento VERTICAL em mobile",
          description: "Valores: bottom, center e top",
          type: "string",
          enum: ["bottom", "center", "top"],
          default: "center"
        }
      }
    }
  }
}

export const schema = {
  title: "ImageWithButtonAndText",
  description: "ImageWithButtonAndText",
  type: "object",
  properties: {
    image: imageTypeSchema
  }
}
