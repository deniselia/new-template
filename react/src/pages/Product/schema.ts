export const schema = {
  title: "Product Page",
  type: "object",
  properties: {
    produto_esgotado: {
      type: "object",
      title: "produto esgotado",
      properties: {
        title: {
          title: "Produto esgotado: título",
          type: "string",
          default: ""
        },
        description: {
          title: "Produto esgotado:  descrição",
          type: "string",
          default: ""
        },
      }
    },
    titleDescription: {
      title: "Texto Descrição",
      type: "string",
      default: "Descrição do Produto"
    },
    titleComposition: {
      title: "Texto Composição",
      type: "string",
      default: "Composição"
    },
    titleMeasureTable: {
      title: "Texto Tabela de medidas",
      type: "string",
      default: "Tabela de Medidas"
    },
  }
}
