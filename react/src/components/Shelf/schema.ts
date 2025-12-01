export const schema =  {
  title: "Shelf",
  type: "object",
  properties: {
    title: {
      title: "titulo da seção da shelf",
      type: "string",
      default: ""
    },
    description: {
      title: "descrição da seção da shelf",
      type: "string",
      default: ""
    },
  }
}
