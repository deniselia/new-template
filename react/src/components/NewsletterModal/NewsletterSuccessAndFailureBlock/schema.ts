export const schema = {
  title: "Newsletter SuccessAndFailure Block",
  type: "object",
  properties: {
    image: {
      title: "icone",
      type: "string",
      widget: {
        'ui:widget': 'image-uploader'
      },
      default: "#"
    },
    title: {
      title: "titulo desejado",
      type: "string",
      default: ""
    },
    description: {
      title: "Descrição desejada",
      type: "string",
      default: ""
    }
  }
}
