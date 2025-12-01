import React, { Fragment, useState } from "react";
import { useMedia } from "../../../../hooks/useMedia";

type GenderProps = {
  displayName: string;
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
    name: string;
    link: string;
  }[];
};
type SelectCategoryByGender = {
  title: string;
  man: GenderProps;
  woman: GenderProps;
};

function OptionsForGender(item: { name: string; link: string }) {
  return (
    <Fragment key={item.name}>
      <li>
        <a href={item.name}>{item.name}</a>
      </li>
    </Fragment>
  );
}
export const SelectCategoryByGender: StorefrontFunctionComponent<
  SelectCategoryByGender
> = ({ man, title, woman }) => {
  const [genderSelect, setGenderSelect] = useState("woman");
  const isMobile = useMedia("(max-width: 1024px)");

  const obj: { [key: string]: GenderProps } = {
    man,
    woman
  };

  return (
    <div className="select-category-by-gender-content">
      {isMobile ? (
        <>
          <div className="gender-select">
            <h3>{title}</h3>
            <nav>
              <ul>
                <li
                  className={`${genderSelect === "woman" ? "active" : ""}`}
                  onClick={() => setGenderSelect("woman")}
                >
                  MULHER
                </li>
                <span className="separator" />
                <li
                  className={`${genderSelect === "man" ? "active" : ""}`}
                  onClick={() => setGenderSelect("man")}
                >
                  HOMEM
                </li>
              </ul>
            </nav>
          </div>
          <div className="options-container">
            <img src={obj[genderSelect].banner.mobile.img} alt="" />
            <ul className="options-list">
              {obj[genderSelect].items.map(OptionsForGender)}
            </ul>
          </div>
        </>
      ) : (
        <>
          <div className={`gender-select-desktop ${genderSelect.toString()}`}>
            <h3>{title}</h3>
            <nav>
              <ul>
                <li
                  className={`${genderSelect === "woman" ? "active" : ""}`}
                  onClick={() => setGenderSelect("woman")}
                >
                  MULHER
                  <nav className="woman-options">
                    <ul>{woman.items.map(OptionsForGender)}</ul>
                  </nav>
                </li>
                <span className="separator" />
                <li
                  className={`${genderSelect === "man" ? "active" : ""}`}
                  onClick={() => setGenderSelect("man")}
                >
                  HOMEM
                  <nav className="man-options">
                    <ul>{man.items.map(OptionsForGender)}</ul>
                  </nav>
                </li>
              </ul>
            </nav>
          </div>
          <article className="woman-gender">
            <img src={woman.banner.desktop.img} alt={woman.banner.mobile.img} />
          </article>
          <article className="man-gender">
            <img src={man.banner.desktop.img} alt={man.banner.mobile.img} />
          </article>
        </>
      )}
    </div>
  );
};

SelectCategoryByGender.schema = {
  type: "object",
  title: "Shelf de selecionar por estílo",
  properties: {
    title: {
      type: "string",
      title: "Título da seção",
      default: "#"
    },
    man: {
      title: "Seção másculina",
      type: "object",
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
        },

        displayName: {
          type: "string",
          title: "Título da seção másculina"
        },
        items: {
          type: "array",
          title: "items da seção",
          items: {
            type: "object",
            title: "Item da seção",
            properties: {
              name: {
                type: "string",
                title: "Nome da opção",
                default: "#"
              },
              link: {
                type: "string",
                title: "Nome da opção",
                default: "#"
              }
            }
          }
        }
      }
    },
    woman: {
      title: "Seção feminina",
      type: "object",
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
        },

        displayName: {
          type: "string",
          title: "Título da seção másculina"
        },
        items: {
          type: "array",
          title: "items da seção",
          items: {
            type: "object",
            title: "Item da seção",
            properties: {
              name: {
                type: "string",
                title: "Nome da opção",
                default: "#"
              },
              link: {
                type: "string",
                title: "Nome da opção",
                default: "#"
              }
            }
          }
        }
      }
    }
  }
};
