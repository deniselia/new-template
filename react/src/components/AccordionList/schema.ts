export const schema = {
  title: "Accordion List",
  description: "Accordion List",
  type: "object",
  properties: {
    accordions: {
      type: "array",
      title: "Accordions",
      items: {
        type: "object",
        title: "Accordion",
        properties: {
          sectionTitle: {
            type: "string",
            title: "título da seção de accordions (colocar apenas no primeiro de cada seção)",
            default: ""
          },
          title: {
            type: "string",
            default: ""
          },
          text: {
            type: "string",
            default: ""
          }
        }
      }
    },
  }
}