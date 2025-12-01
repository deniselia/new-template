export const schema = {
  title: "NavBar / Menu",
  type: "object",
  properties: {
    menu: {
      title: "Menu",
      type: "array",
      items: {
        title: "Título do primeiro nível do menu",
        type: "object",
        properties: {
          title: {
            title: "Título do primeiro nível do menu",
            type: "string",
            default: ""
          },
          showSubmenu: {
            title: "Mostrar submenu",
            type: "boolean",
            default: true
          },
          link: {
            title: "Link do primeiro nível do menu",
            type: "string",
            default: "#"
          },
          desktopImage: {
            title: "Imagem desktop",
            type: "object",
            properties: {
              url: {
                title: "imagem em desktop",
                type: "string",
                widget: {
                  "ui:widget": "image-uploader"
                },
                default: "#"
              },
              link: {
                title: "Link da imagem",
                type: "string",
                default: "#"
              }
            }
          },
          submenus: {
            title: "Submenu (menu de segundo nível)",
            type: "array",
            items: {
              title: "Submenu",
              type: "object",
              properties: {
                title: {
                  title: "Título de coluna do submenu",
                  type: "string",
                  default: ""
                },
                link: {
                  title: "Link de coluna do submenu",
                  type: "string",
                  default: "#"
                },
                submenus: {
                  title: "Submenu (menu de terceiro nível)",
                  type: "array",
                  items: {
                    title: "Submenu (menu de terceiro nível)",
                    type: "object",
                    properties: {
                      title: {
                        title: "Título do link do submenu",
                        type: "string",
                        default: ""
                      },
                      link: {
                        title: "Link do item do submenu",
                        type: "string",
                        default: "#"
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    ourShops: {
      title: "Nossas Lojas menu mobile",
      type: "object",
      properties: {
        text: {
          title: "texto",
          type: "string",
          default: ""
        },
        link: {
          title: "link",
          type: "string",
          default: "#"
        }
      }
    },
    contact: {
      title: "Contato menu mobile",
      type: "object",
      properties: {
        text: {
          title: "texto",
          type: "string",
          default: ""
        },
        link: {
          title: "link",
          type: "string",
          default: "#"
        }
      }
    },
    institucionalLinks: {
      type: "array",
      title: "Links institucionais",
      items: {
        title: "Link institucional",
        type: "object",
        properties: {
          link: {
            type: "string",
            title: "Link da página"
          },
          name: {
            type: "string",
            title: "Nome da página"
          }
        }
      }
    }
  }
};
