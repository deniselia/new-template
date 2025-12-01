const aboutSchema = {
  type: "object",
  title: "Informações da área 'about'",
  properties: {
    title: {
      type: "string",
      title: "Titulo da seção da área 'about'",
      default: ""
    },
    fields: {
      type: "array",
      title: "Links da área de about",
      items: {
        type: "object",
        title: "Link da área de about",
        properties: {
          text: {
            type: "string",
            title: "Texto",
            default: ""
          },
          link: {
            type: "string",
            title: "Link desejado",
            default: "#"
          }
        }
      }
    }
  }
};

const sacSchema = {
  type: "object",
  title: "Informações da área 'sac'",
  properties: {
    phone: {
      title: "Número para atendimento",
      type: "string",
      default: "#"
    },
    email: {
      title: "Email para atendimento",
      type: "string",
      default: "#"
    },
    middleText: {
      title: "Texto descritivo",
      type: "string",
      default: "#"
    },
    chat: {
      title: "Conteúdo chat",
      type: "object",
      properties: {
        description: {
          title: "Descrição atendimento",
          type: "string",
          default: "#"
        },
        title: {
          title: "Titulo atendimento",
          type: "string",
          default: "#"
        }
      }
    }
  }
};

const socialMediasSchema = {
  title: "Social medias area",
  type: "object",
  properties: {
    title: {
      title: "Titulo sessão",
      type: "string"
    },
    items: {
      title: "Social media item",
      type: "array",
      items: {
        title: "item",
        type: "object",
        properties: {
          img: {
            title: "Imagem social media",
            type: "string",
            widget: {
              "ui:widget": "image-uploader"
            },
            default: "#"
          },
          link: {
            title: "link atendimento",
            type: "string",
            default: "#"
          }
        }
      }
    }
  }
};

const descriptionAreaSchema = {
  type: "object",
  title: "Logo e descrição",
  properties: {
    logo: {
      title: "imagem em desktop",
      type: "string",
      widget: {
        "ui:widget": "image-uploader"
      },
      default: "#"
    },
    description: {
      title: "Descrição",
      type: "string",
      default: "#"
    }
  }
};

const mahoganyLojas = {
  title: "Encontre mahogany",
  type: "object",
  properties: {
    displayName: {
      title: "Nome exibido",
      type: "string",
      default: "#"
    },
    link: {
      title: "Link da sessão",
      type: "string",
      default: "#"
    }
  }
};

const infosSchema = {
  type: "object",
  title: "Informações do footer",
  properties: {
    descriptionArea: descriptionAreaSchema,
    mahoganyLojas,
    aboutUs: aboutSchema,
    polices: aboutSchema,
    franchiseAndResale: aboutSchema,
    socialMedias: socialMediasSchema,
    sac: sacSchema
  }
};

const logosSchema = {
  type: "object",
  title: "Links das logos do footer",
  properties: {
    payment: {
      type: "array",
      items: {
        type: "object",
        title: "Logo de meio de pagamento",
        properties: {
          url: {
            title: "Bandeira de forma de pagamento aceita no site",
            type: "string",
            widget: {
              "ui:widget": "image-uploader"
            },
            default: "#"
          },
          alt: {
            type: "string",
            title: "Texto altenativo da imagem",
            description:
              "Texto breve que descreva a imagem, importante para acessibilidade",
            default: ""
          }
        }
      }
    },
    developers: {
      type: "array",
      items: {
        type: "object",
        title: "Logo de meio de pagamento",
        properties: {
          url: {
            title: "Logo das marcas que desenvolveram o site",
            type: "string",
            widget: {
              "ui:widget": "image-uploader"
            },
            default: "#"
          },
          alt: {
            type: "string",
            title: "Texto altenativo da imagem",
            description:
              "Texto breve que descreva a imagem, importante para acessibilidade",
            default: ""
          }
        }
      }
    }
  }
};

export const footerSchema = {
  type: "object",
  title: "Dados do Footer",
  description: "Informações do footer",
  properties: {
    infos: infosSchema,
    logos: logosSchema,
    copyright: {
      type: "string",
      title: "Texto de copyright",
      default: ""
    }
  }
};
