export const schema = {
  title: "Menu Institutional",
  type: "object",
  properties: {
    menu: {
      title: "Menu",
      type: "array",
      items: {
        type: "object",
        properties: {
          title: {
            title: "Title",
            type: "string",
            default: ""
          },
          link: {
            title: "link",
            type: "string",
            default: ""
          }
        }
      }
    },

    menuButtonTitle: {
      title: "Button title mobile",
      type: "string",
      default: ""
    }
  }
}
