export const schema = {
  title: "Página dúvidas frequentes",
  type: "object",
  properties: {
    questions: {
      title: "Questões e respostas",
      type: "array",
      items: {
        title: "questão",
        type: "object",
        properties: {
          title: {
            title: "Questão",
            type: "string",
            default: ""
          },
          answer: {
            title: "Resposta da questão",
            type: "string",
            default: ""
          }
        }
      }
    }
  }
};
