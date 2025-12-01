import React, { Fragment } from "react";
import { useMedia } from "../../../../hooks/useMedia";
import { SliderLayout } from "vtex.slider-layout";

type SelectByStyleProps = {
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
  items: {
    img: string;
    primaryDescription: string;
    secundaryDescription: string;
    link: string;
  }[];
  link: string;
};
export const SelectByStyle: StorefrontFunctionComponent<SelectByStyleProps> = ({
  banner,
  items,
  link
}) => {
  const isMobile = useMedia("(max-width: 1024px)");
  return (
    <div className="select-by-style-content">
      <div className="banner-wrapper">
        <a href={link}>
          <img
            src={isMobile ? banner.mobile.img : banner.desktop.img}
            alt={isMobile ? banner.mobile.img : banner.desktop.img}
          />
        </a>
      </div>
      <div className="style-items">
        <SliderLayout
          itemsPerPage={{
            desktop: 3,
            tablet: 2,
            phone: 1
          }}
          // fullWidth={true}
          infinite={false}
          // centerMode={true}
          showNavigationArrows="always"
        >
          {items.map((item) => {
            return (
              <Fragment key={item.link}>
                <div className="item-wrapper">
                  <a href={item.link}>
                    <div className="item-img-content">
                      <figure>
                        <img src={item.img} alt="" />
                      </figure>
                    </div>
                    <p className="item-primary-description">
                      {item.primaryDescription}
                    </p>
                    <span>{item.secundaryDescription}</span>
                  </a>
                </div>
              </Fragment>
            );
          })}
        </SliderLayout>
      </div>
      {isMobile && (
        <button className="view-more">
          <a href={link}>VER Mais</a>
        </button>
      )}
    </div>
  );
};

SelectByStyle.schema = {
  type: "object",
  title: "Shelf de selecionar por estílo",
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
    },
    items: {
      type: "array",
      title: "Items da shelf",
      items: {
        type: "object",
        title: "item da shelf",
        properties: {
          img: {
            title: "imagem",
            type: "string",
            widget: {
              "ui:widget": "image-uploader"
            },
            default: "#"
          },
          primaryDescripion: {
            type: "string",
            default: " ",
            title: "Descrição primária"
          },
          secundaryDescription: {
            type: "string",
            default: " ",
            title: "Descrição secundária"
          },
          link: {
            type: "string",
            default: " ",
            title: "Link do item"
          }
        }
      }
    },
    link: {
      type: "string",
      title: "link geral",
      default: "#"
    }
  }
};
