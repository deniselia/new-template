import { imageTypeSchema } from "../ImageWithButtonAndText/schema";

export const schema = {
  title: "ImageWithButtonAndTextSlider",
  description: "ImageWithButtonAndTextSlider",
  type: "object",
  properties: {
    images: {
      type: "array",
      items: {
        title: "ImageWithButtonAndText",
        description: "ImageWithButtonAndText",
        type: "object",
        properties: {
          ...imageTypeSchema.properties
        }
      }
    },
    config: {
      type: 'object',
      title: "configurações",
      properties: {
        autoplay: {
          type: 'object',
          properties: {
            timeout: {
              type: 'number',
            },
            stopOnHover: {
              type: 'boolean',
            },
          },
        },
        itemsPerPage: {
          type: 'object',
          properties: {
            desktop: {
              default: 5,
              type: 'number',
            },
            tablet: {
              default: 3,
              type: 'number',
            },
            phone: {
              default: 1,
              type: 'number',
            },
          },
        },
      },
    }
  }
}
