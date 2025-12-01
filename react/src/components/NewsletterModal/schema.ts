export const schema = {
  title: "Newsletter Modal",
  type: "object",
  properties: {
    image: {
      title: "imagem em desktop",
      type: "string",
      widget: {
        "ui:widget": "image-uploader"
      },
      default: "#"
    },
    mobile_image: {
      title: "imagem em mobile",
      type: "string",
      widget: {
        "ui:widget": "image-uploader"
      },
      default: "#"
    },
    title: {
      title: "titulo desejado",
      type: "string",
      default: ""
    },
    discount_conditions_text: {
      title: "texto sobre o desconto",
      type: "string",
      default: ""
    }
  }
};
