import React, { Fragment, useEffect, useRef, useState } from "react";
import { CSSTransition } from "react-transition-group";
import { MenuMobileProps } from "./types";

import axios from "axios";
export const MenuMobile: StorefrontFunctionComponent<MenuMobileProps> = ({
  menu = [],
  LoginContainer,
  institucionalLinks
}) => {
  const [activeMenu, setActiveMenu] = useState("main");
  const [secondaryMenu, setSecondaryMenu] = useState("secondary");
  const [authenticatedUser, setAuthenticatedUser] = useState<null | {}>();
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [loginNav, setLoginNav] = useState(false);
  const loginContainerRef = useRef<HTMLDivElement>(null);

  function handleNavigateMenu(destination: string, classState: string) {
    setActiveMenu(destination);
    setSecondaryMenu(classState);
  }

  const userLogout = () => {
    const returnUrl = `${window.location.origin}/?logged=true`;

    window.location.href = `/api/vtexid/pub/logout?scope=mahogany&returnUrl=${returnUrl}`;
  };

  useEffect(() => {
    setLoadingAuth(true);
    axios
      .get(
        "/api/sessions?items=profile.firstName,profile.isAuthenticated,profile.lastName"
      )
      .then((res) => {
        console.log("res", res.data);
        if (res.data.namespaces.profile.isAuthenticated.value === "true") {
          setAuthenticatedUser(res.data);
        }
        setLoadingAuth(false);
      });
    console.log(authenticatedUser, setAuthenticatedUser);
  }, []);

  return (
    <div className="menu-container-tennisbar">
      <CSSTransition
        in={activeMenu === "main"}
        unmountOnExit
        timeout={500}
        classNames="menu-primary"
      >
        <div className="menu">
          <div
            ref={loginContainerRef}
            className={`menu-head ${loadingAuth ? "loading" : ""} ${
              authenticatedUser ? "logged" : ""
            }`}
          >
            {authenticatedUser ? (
              <div className="user-authenticated-wrapper">
                <h2 onClick={() => setLoginNav((old) => !old)}>
                  <span>
                    Olá,{" "}
                    <strong>
                      {
                        //@ts-ignore
                        authenticatedUser?.namespaces?.profile?.firstName
                          ?.value || "Usuario"
                      }
                    </strong>
                  </span>
                  <span className="arrow">
                    <img
                      src="/arquivos/generic-arrow.png"
                      alt=""
                      style={{
                        transform: loginNav ? "rotate(0deg)" : "rotate(180deg)"
                      }}
                    />
                  </span>
                </h2>
                <nav
                  style={{
                    height: loginNav ? "max-content" : "0px",
                    overflow: "hidden"
                  }}
                >
                  <ul>
                    <li>
                      <img src="/arquivos/login-icon-black.png" alt="" />
                      <a href="/account">Minha conta</a>
                    </li>
                    <li>
                      <img src="/arquivos/black-favorite-icon.png" alt="" />
                      <a href="">Lista de desejos</a>
                    </li>
                    <li>
                      <img src="/arquivos/car-icon.png" alt="" />
                      <a href="">Meus pedidos</a>
                    </li>
                    <li>
                      <img src="/arquivos/black-x.png" alt="" />
                      <button onClick={userLogout}>Sair</button>
                    </li>
                  </ul>
                </nav>
              </div>
            ) : (
              <LoginContainer />
            )}
          </div>

          {menu?.map((menu_item) => (
            <button
              className="menu_item menu_item-1"
              key={menu_item.title}
              onClick={() => {
                if (menu_item.showSubmenu) {
                  setActiveMenu(`${menu_item.title}-submenu`);
                }
              }}
            >
              <div>
                <a href={menu_item.link}>{menu_item.title}</a>
                {menu_item.showSubmenu && (
                  <svg
                    width="12"
                    height="20"
                    viewBox="0 0 12 20"
                    fill="#000000"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M11.2552 1.36768L1.95949 9.99946L11.2552 18.6312L10.348 19.6083L1.68006e-06 9.99946L10.348 0.390625L11.2552 1.36768Z"
                      fill="#000000"
                    />
                  </svg>
                )}
              </div>
            </button>
          ))}
          <div className="institucional-links">
            <h2>Institucional</h2>
            <ul>
              {institucionalLinks.map((item) => {
                return (
                  <Fragment key={item.name}>
                    <li>
                      <a href={item.link}>{item.name}</a>
                    </li>
                  </Fragment>
                );
              })}
            </ul>
          </div>
        </div>
      </CSSTransition>

      {menu?.map((menu_item) => (
        <CSSTransition
          key={menu_item.title}
          in={activeMenu === `${menu_item.title}-submenu`}
          unmountOnExit
          timeout={500}
          classNames={`menu-${secondaryMenu}`}
        >
          <div className="menu">
            <button
              className="menu-head goback"
              onClick={() => handleNavigateMenu("main", "secondary")}
            >
              <div>
                <svg
                  width="12"
                  height="20"
                  viewBox="0 0 12 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M11.2552 1.36768L1.95949 9.99946L11.2552 18.6312L10.348 19.6083L1.68006e-06 9.99946L10.348 0.390625L11.2552 1.36768Z"
                    fill="#898A89"
                  />
                </svg>
                <a href={menu_item.link}>{menu_item.title}</a>
              </div>
            </button>
            <button
              className="menu_item menu_item-1 root-link"
              key={menu_item.title}
            >
              <div>
                <a href={menu_item.link}>Ver tudo</a>
              </div>
            </button>
            {menu_item.submenus.map((menu_item) => (
              <button
                className="menu_item menu_item-1"
                key={menu_item.title}
                onClick={() => {
                  if (
                    Array.isArray(menu_item.submenus) &&
                    menu_item.submenus.length > 0
                  ) {
                    setActiveMenu(`${menu_item.title}-submenu-2`);
                  }
                }}
              >
                <div>
                  <a href={menu_item.link}>{menu_item.title}</a>
                  {Array.isArray(menu_item.submenus) &&
                    menu_item.submenus.length > 0 && (
                      <svg
                        width="12"
                        height="20"
                        viewBox="0 0 12 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M11.2552 1.36768L1.95949 9.99946L11.2552 18.6312L10.348 19.6083L1.68006e-06 9.99946L10.348 0.390625L11.2552 1.36768Z"
                          fill="#000"
                        />
                      </svg>
                    )}
                </div>
              </button>
            ))}
          </div>
        </CSSTransition>
      ))}
      {menu?.map((menu_item_root) =>
        menu_item_root.submenus.map((menu_item) => {
          return (
            <CSSTransition
              key={menu_item.title}
              in={activeMenu === `${menu_item.title}-submenu-2`}
              unmountOnExit
              timeout={500}
              classNames={`menu-${secondaryMenu}`}
            >
              <div className="menu">
                <button
                  className="menu-head goback"
                  onClick={() => handleNavigateMenu("main", "secondary")}
                >
                  <div>
                    <svg
                      width="12"
                      height="20"
                      viewBox="0 0 12 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11.2552 1.36768L1.95949 9.99946L11.2552 18.6312L10.348 19.6083L1.68006e-06 9.99946L10.348 0.390625L11.2552 1.36768Z"
                        fill="#898A89"
                      />
                    </svg>
                    <a href={menu_item.link}>{menu_item.title}</a>
                  </div>
                </button>
                <button
                  className="menu_item menu_item-1 root-link"
                  key={menu_item.title}
                >
                  <div>
                    <a href={menu_item_root.link}>Ver tudo</a>
                  </div>
                </button>
                {menu_item?.submenus?.map((menu_item) => (
                  <button
                    className="menu_item menu_item-1"
                    key={menu_item.title}
                  >
                    <div>
                      <a href={menu_item.link}>{menu_item.title}</a>
                    </div>
                  </button>
                ))}
              </div>
            </CSSTransition>
          );
        })
      )}
    </div>
  );
};
