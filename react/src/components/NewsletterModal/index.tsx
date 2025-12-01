import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import Cookies from "js-cookie";

import "./global.css";
import { NewsletterModalProps } from "./types";
import { schema } from "./schema";

export const NewsletterModal: StorefrontFunctionComponent<
  NewsletterModalProps
> = ({ image, title, discount_conditions_text, mobile_image, Newsletter }) => {
  const [modalIsOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const newsExists = Cookies.get("news");
    const appearedToday = Cookies.get("appearedToday");

    if (!newsExists && !appearedToday) {
      setTimeout(() => {
        setIsOpen(true);
        Cookies.set("appearedToday", "true", { expires: 1 });
      }, 1500);
    }
  }, []);

  function closeModal() {
    setIsOpen(false);
  }

  const isMobile = window.innerWidth <= 700;

  return (
    <Modal
      isOpen={modalIsOpen}
      onRequestClose={closeModal}
      shouldCloseOnOverlayClick={false}
      className="newsletterModal"
      overlayClassName="newsletterModal-overlay"
    >
      {!isMobile && (
        <button className="close" onClick={closeModal}>
          <img src="/arquivos/white-x.png" alt="Close" />
        </button>
      )}

      <img src={isMobile ? mobile_image : image} alt="Newsletter modal" />

      <div className="text">
        {isMobile && (
          <button className="close" onClick={closeModal}>
            <img src="/arquivos/white-x.png" alt="Close" />
          </button>
        )}
        <h2>{title}</h2>
        <Newsletter />

        <span className="disclaimer">{discount_conditions_text}</span>
      </div>
    </Modal>
  );
};

NewsletterModal.schema = schema;
