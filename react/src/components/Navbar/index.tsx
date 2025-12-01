import React from "react";
import { MenuDesktop } from "./Menu/desktop";
import { MenuMobile } from "./Menu/mobile";
import { schema } from "./schema";

// import './global.css'; importado em styles/vtex.store-components.scss
import { NavbarProps } from "./types";

export const Navbar: StorefrontFunctionComponent<NavbarProps> = ({
  menu = [],
  links,
  LoginContainer,
  institucionalLinks
}) => {
  const isMobile = window.innerWidth <= 1024;

  return (
    <nav className="navbar-tennisbar">
      {isMobile ? (
        <MenuMobile
          menu={menu}
          links={links}
          LoginContainer={LoginContainer}
          institucionalLinks={institucionalLinks}
        />
      ) : (
        <ul className="navbar-nav">
          {menu?.map((menu_item) => (
            <li key={menu_item.title}>
              <a href={menu_item.link}>{menu_item.title}</a>

              {menu_item?.showSubmenu && (
                <MenuDesktop menu={menu_item.submenus} />
              )}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

Navbar.schema = schema;
