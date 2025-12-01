import React, { Fragment } from "react";
import { useMedia } from "../../../../hooks/useMedia";

type SocialNetWorksProps = {
  title: string;
  items: {
    banner: {
      desktop: {
        img: string;
        alt: string;
      };
      mobile: {
        img: string;
        alt: string;
      };
    };
  }[];
};
export const SocialNetworks: StorefrontFunctionComponent<
  SocialNetWorksProps
> = ({ items, title }) => {
  const isMobile = useMedia("(max-width: 1024px)");
  return (
    <div className="social-networks-content">
      <div className="inner-content">
        <h2>{title}</h2>
        <section className="side-content">
          {items.map((item, index) => {
            return (
              <Fragment key={index}>
                <div className="banner-wrapper">
                  <figure>
                    <img
                      src={
                        isMobile
                          ? item.banner.mobile.img
                          : item.banner.desktop.img
                      }
                      alt={
                        isMobile
                          ? item.banner.mobile.alt
                          : item.banner.mobile.alt
                      }
                    />
                  </figure>
                </div>
              </Fragment>
            );
          })}
        </section>
      </div>
    </div>
  );
};

SocialNetworks.schema = {
  title: "Links das redes sociais",
  type: "object",
  properties: {
    title: {
      type: "string",
      title: "Título do lado esquerdo",
      default: "#"
    },
    items: {
      type: "array",
      title: "Items da seçao",
      items: {
        type: "object",
        title: "Item",
        properties: {
          banner: {
            type: "object",
            title: "Banner do lado esquerdo",
            properties: {
              desktop: {
                type: "object",
                title: "Propriedades",
                properties: {
                  img: {
                    title: "imagem desktop",
                    type: "string",
                    widget: {
                      "ui:widget": "image-uploader"
                    },
                    default: "#"
                  },
                  alt: {
                    type: "string",
                    title: "alt da imagem",
                    default: " "
                  }
                }
              },
              mobile: {
                type: "object",
                title: "Propriedades",
                properties: {
                  img: {
                    title: "imagem",
                    type: "string",
                    widget: {
                      "ui:widget": "image-uploader"
                    },
                    default: "#"
                  },
                  alt: {
                    type: "string",
                    title: "alt da imagem",
                    default: " "
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};
