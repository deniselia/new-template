export const schema = {
  type: "object",
  title: "Seção de outros canais",
  properties: {
    title: {
      title: "Título da página",
      type: "string",
      default: ""
    },
    description: {
      title: "Descrição da página",
      type: "string",
      default: ""
    },
    contacts: {
      title: "Contatos",
      type: "object",
      properties: {
        title: {
          title: "Título da área de contatos",
          type: "string",
          default: ""
        },
        sub_title: {
          title: "Sub título da área de contatos",
          type: "string",
          default: ""
        },
        description: {
          title: "Descrição da seção",
          type: "string",
          default: ""
        },
        contacts: {
          title: "Contatos",
          type: "array",
          items: {
            type: "object",
            title: "Contato",
            properties: {
              title: {
                title: "Texto do contato",
                type: "string",
                default: ""
              },
              text: {
                title: "subtexto",
                type: "string",
                default: ""
              }
            }
          }
        }
      }
    }
  }
};
