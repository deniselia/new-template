import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";

import "./global.css";

export const AcceptCookies: StorefrontFunctionComponent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isAccepted = Cookies.get("aceitou-os-cookies?");

    if (!isAccepted) {
      setIsVisible(true);
    }
  }, [isVisible]);

  const handleClosePopup = () => {
    Cookies.set("aceitou-os-cookies?", "sim", { expires: 365 });
    //TODO: verificar necessidade de expiração de cookie
    setIsVisible(false);
  };

  const closeCookies = () => {
    const divBox = document.querySelector(".box-cookies") as HTMLElement;
    divBox.style.display = "none";
  };

  return (
    <>
      {isVisible && (
        <div className="box-cookies">
          <div>
            <div className="info-warning">
              <img src="/arquivos/icon-warning.png" alt="warn" />
              <p className="msg-cookies">
                Nós utilizamos cookies e outras tecnologias semelhantes para
                personalizar e melhorar a sua experiência e segurança conosco.
                Ao navegar em nosso site, você concorda e consente com nossa
                <a href="/institucional/politica-de-privacidade">
                  Política de Privacidade.
                </a>
              </p>
            </div>
            <button
              className="accept-cookies-button"
              onClick={handleClosePopup}
            >
              OK, ENTENDI
            </button>
            <button className="close-cookies-button" onClick={closeCookies}>
              <img
                src="/arquivos/icon-close.png?v=1"
                data-src="/arquivos/icon-close.png?v=1"
                alt="icon-warn"
              />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
