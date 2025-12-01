import React from "react";

import "./global.css";
import { MenuDesktopProps } from "./types";
import { mapedMenus } from "./utils";

export const MenuDesktop: StorefrontFunctionComponent<MenuDesktopProps> = ({
  menu = []
}) => {
  const submenus = mapedMenus(menu);
  return (
    <div className={`react-tennisbar-menu`}>
      {Object.keys(submenus).map((item) => {
        return (
          <div key={item} className="navbar-item">
            <a href={"/"} className="root-category">
              <h3>{item}</h3>
            </a>
            <ul>
              {submenus[item].values.map((item) => {
                return (
                  <li key={item.title}>
                    <a href={item.link}>
                      <span>{item.title}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
      {menu?.map((menu_item) => {
        return Array.isArray(menu_item.submenus) &&
          menu_item.submenus.length > 0 ? (
          <div key={menu_item.title} className="navbar-item">
            <a href={menu_item.link} className="root-category">
              <h3>{menu_item.title}</h3>
            </a>

            <ul>
              {menu_item.submenus &&
                menu_item.submenus.map((item) => {
                  return (
                    <li key={item.title}>
                      <a href={item.link}>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  );
                })}
            </ul>
          </div>
        ) : (
          <></>
        );
      })}
    </div>
  );
};
