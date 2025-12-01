export const schema = {
  title: "Questions Institutional",
  type: "object",
  properties: {
    questions: {
      title: "Questions",
      type: "array",
      items: {
        type: "object",
        properties: {
          question: {
            title: "Question",
            type: "string",
            default: ""
          },
          answers: {
            title: "Answers",
            type: "array",
            items: {
              type: "object",
              properties: {
                answer: {
                  title: "Answer",
                  type: "string",
                  default: ""
                }
              }
            }
          }
        }
      }
    }
  }
}
