import React, { ReactNode, useRef, useState } from "react";

import { Portal } from "../Portal";
import "./global.css";
import { useOutsideClick } from "./hooks/useOutsideClick";

interface OverlayCustomProps {
  children: ReactNode;
  triggerLabel?: string;
}

const OverlayCustom: StorefrontFunctionComponent<OverlayCustomProps> = ({
  children,
  triggerLabel = "Click me!"
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const outsideClickHandler = useRef(null);

  useOutsideClick(outsideClickHandler, (state: boolean) => setIsVisible(state));

  const handleIfIsVisible = () => {
    setIsVisible(true);
  };

  const handleIfIsNotVisible = () => {
    setIsVisible(false);
  };

  return (
    <div className="overlay-custom__trigger">
      <button
        type="button"
        className="overlay-custom__button"
        onClick={handleIfIsVisible}
      >
        <p className="overlay-custom__paragraph">{triggerLabel}</p>
      </button>
      {isVisible && (
        <Portal>
          <div className="overlay-custom__popper">
            <div
              className="overlay-custom__outsideClickHandler"
              ref={outsideClickHandler}
            >
              <div className="overlay-custom__container">
                <div className="overlay-custom__header">
                  <button
                    type="button"
                    className="overlay-custom__button overlay-custom__button--close"
                    onClick={handleIfIsNotVisible}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M9.05692 9.99972L1.52832 2.47113L2.47113 1.52832L9.99973 9.05691L17.5283 1.52832L18.4711 2.47113L10.9425 9.99972L18.4711 17.5283L17.5283 18.4711L9.99973 10.9425L2.47113 18.4711L1.52832 17.5283L9.05692 9.99972Z"
                        fill="black"
                      />
                    </svg>
                  </button>
                </div>
                {children}
              </div>
            </div>
          </div>
        </Portal>
      )}
    </div>
  );
};

export default OverlayCustom;
