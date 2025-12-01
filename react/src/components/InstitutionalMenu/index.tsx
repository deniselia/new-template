import React from "react";

import { useMedia } from "../../hooks/useMedia";

import { schema } from "./schema";
import { InstitutionalMenuProps } from "./types";

import "./global.css";

export const InstitutionalMenu: StorefrontFunctionComponent<
  InstitutionalMenuProps
> = ({ menu, menuButtonTitle }) => {
  const isMobile = useMedia("(max-width: 1024px)");

  const [path, setPath] = React.useState("");
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const { pathname } = window.location;

    setPath(pathname);
  }, [window.location]);

  return (
    <section className="institutional__area-menu">
      <div className="institutional__container container">
        <div className={`institutional__menu ${menuOpen ? "js-open" : ""}`}>
          {isMobile && (
            <button
              type="button"
              className="institutional__menu--button"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuButtonTitle}
            </button>
          )}

          <div className="institutional__menu--content">
            <div className="institutional__menu--selector">
              <ul className="institutional__menu--selector-list">
                {menu.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.link}
                      className={`institutional__menu--link ${
                        path === item.link ? "active" : ""
                      }`}
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {isMobile && (
              <div
                className="institutional__menu--overlay"
                onClick={() => setMenuOpen(!menuOpen)}
              ></div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

InstitutionalMenu.schema = schema;
