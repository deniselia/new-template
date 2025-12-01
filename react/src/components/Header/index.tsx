import React, { Fragment, useEffect, useRef, useState } from "react";

import "./global.css"; // importado em styles/vtex.store-components.scss
import { HeaderProps } from "./types";
import { schema } from "./schema";
import { useMedia } from "../../hooks/useMedia";
import { Portal } from "../Portal/index";
//@ts-ignore
import { useRuntime } from "vtex.render-runtime";
import axios from "axios";
// import { AcceptCookies } from '../AcceptCookies';
// import { ClientSide } from "vtex.my-account"
const Header: StorefrontFunctionComponent<HeaderProps> = ({
  SearchBar,
  LoginButton,
  Minicart,
  Logo,
  LogoMobile,
  LogoBlack,
  Navbar,
  loginButtonIcon,
  MenuMobile,
  searchImgs,
  shippingText,
  shippingTextLink,
  LogoBlackMobile,
  infos
}) => {
  const runtime = useRuntime();

  const headerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [searchOpened, setSearchOpened] = useState(false);
  const [headerInFocus, setHeaderInFocus] = useState(false);
  const [isFixed, setIsFixed] = useState(false);

  const headerSpecialPage =
    runtime.page === "store.search#department" || runtime.page === "store.home";

  const isMobile = useMedia("(max-width: 1024px)");
  const isFullHd = useMedia("(min-width: 1440px)");

  const toggleDarkIcons = (state: boolean) => {
    if (isMobile) return;
    setHeaderInFocus(state);
  };
  useEffect(() => {
    window.addEventListener("scroll", handleHeaderFixed);
    menuRef.current?.addEventListener("mouseleave", () => {
      toggleDarkIcons(false);
    });

    menuRef.current?.addEventListener("mouseenter", () => {
      toggleDarkIcons(true);
    });

    return () => {
      window.removeEventListener("scroll", handleHeaderFixed);
      menuRef.current?.removeEventListener("mouseenter", () => {
        toggleDarkIcons(true);
      });
      menuRef.current?.removeEventListener(" mouseleave", () => {
        toggleDarkIcons(false);
      });
    };
  }, [isMobile, isFixed]);

  const handleHeaderFixed = () => {
    const scrollTop = window.scrollY;
    const headerHeight = headerRef.current?.clientHeight;
    scrollTop > headerHeight! ? setIsFixed(true) : setIsFixed(false);
  };

  const NotSpecialPageLogo = () => {
    if (isMobile && isFixed) return <LogoBlackMobile />;
    if (isMobile && !isFixed) return <LogoMobile />;
    if (!isFixed && !headerInFocus) return <Logo loading="eager" />;
    if (!isFixed && headerInFocus) return <LogoBlack loading="eager" />;
    if (isFixed) return <LogoBlack />;
    else return <Logo loading="eager" />;
  };

  const SpecialPageLogo = () => {
    if (isMobile) return <LogoBlackMobile />;
    else return <LogoBlack />;
  };

  const verifyUserAlreadyLogged = () => {
    setTimeout(() => {
      const el = document.querySelector(
        ".vtex-login-2-x-accountOptionsSectionTitle"
      );

      if (el) {
        axios
          .get(
            "/api/sessions?items=profile.firstName,profile.isAuthenticated,profile.lastName"
          )
          .then((res) => {
            if (res.data.namespaces.profile.isAuthenticated.value === "true") {
              el.innerHTML =
                "Olá, " + res.data.namespaces?.profile?.firstName?.value ||
                "Usuario" + "!";
              el.classList.toggle("visible");
            }
          });
      }
    }, 1000);
  };

  return (
    <header
      className={`react-header ${isFixed ? "is-fixed" : ""} ${
        headerSpecialPage ? "specialPage" : "notSpecialPage"
      } ${headerInFocus ? "focused" : ""}`}
      ref={headerRef}
    >
      <div className="preHeader">
        <a href={shippingTextLink}>{shippingText}</a>
      </div>

      <div className={`middleContainer ${isFixed ? "isFixed" : ""}`}>
        {isMobile && (
          <div className="menu_and_search">
            <div className="menu_mobile">
              <MenuMobile />
            </div>
            <button
              className="searchMobile"
              onClick={() => setSearchOpened(!searchOpened)}
            >
              <img
                src={
                  searchOpened
                    ? isFixed
                      ? searchImgs.openBlack
                      : searchImgs.open
                    : isFixed
                    ? searchImgs.openBlack
                    : searchImgs.open
                }
                alt={searchOpened ? "Close Search" : "Open Search"}
              />
            </button>
          </div>
        )}
        {isMobile && searchOpened ? (
          <Portal>
            <div
              className={`searchContainer ${
                searchOpened ? "searchContainer--opened" : ""
              }`}
            >
              <SearchBar />
              <button
                className="close-button"
                onClick={() => setSearchOpened(false)}
              >
                <img src="/arquivos/black-x.png" alt="" />
              </button>
            </div>
          </Portal>
        ) : (
          <div
            className={`searchContainer ${
              searchOpened ? "searchContainer--opened" : ""
            }`}
          >
            <SearchBar />
          </div>
        )}
        <div className="logo">
          {!headerSpecialPage ? <SpecialPageLogo /> : <NotSpecialPageLogo />}
        </div>
        {isFullHd && isFixed && (
          <div
            className={`menu_desktop ${isFixed ? "is-fixed" : ""}`}
            ref={menuRef}
          >
            <Navbar />
          </div>
        )}

        <div className="right-content">
          <div className="more-itens-container">
            {infos.moreLinks.map((item) => {
              return (
                <Fragment key={item.link}>
                  <div className="more-item-wrapper">
                    <a href={item.link}>
                      <img
                        src={
                          isFixed
                            ? item.iconBlack
                            : headerInFocus
                            ? item.iconBlack
                            : !headerSpecialPage
                            ? item.iconBlack
                            : item.icon
                        }
                        alt=""
                      />
                    </a>
                  </div>
                </Fragment>
              );
            })}
          </div>
          <div className="whatsappContainer">
            <a href={infos.whatsappLink} target={"_blank"}>
              <img
                src={
                  isFixed
                    ? "/arquivos/black-whats-icon.png"
                    : headerInFocus
                    ? "/arquivos/black-whats-icon.png"
                    : !headerSpecialPage
                    ? "/arquivos/black-whats-icon.png"
                    : "/arquivos/whats-icon.png"
                }
                alt=""
              />
            </a>
          </div>
          <div
            className="loginButtonContainer"
            style={{
              background: `url(${loginButtonIcon}) no-repeat center`
            }}
            onClick={verifyUserAlreadyLogged}
          >
            <LoginButton />
          </div>
          <div className="minicartContainer">
            <Minicart />
          </div>
        </div>
      </div>

      {!isMobile && !isFixed && (
        <div
          className={`menu_desktop ${isFixed ? "is-fixed" : ""}`}
          ref={menuRef}
        >
          <Navbar />
        </div>
      )}

      {!isMobile && isFixed && !isFullHd && (
        <div
          className={`menu_desktop ${isFixed ? "is-fixed" : ""}`}
          ref={menuRef}
        >
          <Navbar />
        </div>
      )}

      {/* <AcceptCookies /> */}
    </header>
  );
};

Header.schema = schema;

export default Header;
