import React, { useState } from "react";

import { CustomNewsletterProps } from "./types";

import "./global.css";

export const CustomNewsletter: StorefrontFunctionComponent<
  CustomNewsletterProps
> = ({ classContainer = "news-custom-form-modal" }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const sendToMD = (event: any) => {
    event.preventDefault();

    const payload = JSON.stringify({
      email,
      firstName: name,
      isNewsletterOptIn: true
    });

    const url = "/api/dataentities/CL/documents";

    const options = {
      method: "PATCH",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: payload
    };

    fetch(url, options)
      .then((response) => {
        setIsSubmitted(true);

        if (response.status != 400) {
          setName("");
          setEmail("");

          setIsSuccess(true);
        } else {
          setIsSuccess(false);
        }
      })
      .catch((error) => {
        console.log(">> Error", error);
        setIsSuccess(false);
      });
  };

  return (
    <div className={`news-custom-form ${classContainer}`}>
      <div className="form-div">
        <form onSubmit={sendToMD}>
          <div className="input-container">
            <input
              type="text"
              id="name"
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Digite seu nome"
            />
          </div>

          <div className="input-container">
            <input
              type="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Digite seu email"
            />
          </div>
          <p className="mid-text">
            *Cupom não válido para produtos da categoria sale
          </p>
          <div className="button-container">
            <button type="submit" id="button-cl-send">
              Assinar agora
            </button>
          </div>
        </form>

        <div className="message-div">
          {isSubmitted &&
            (isSuccess ? (
              <div className="message-success">
                <h4>Cadastro realizado com sucesso!</h4>
                <span>
                  Você ganhou 10% de desconto na nossa loja. Aproveite.
                </span>
              </div>
            ) : (
              <div className="message-error">
                <h4>Ocorreu um erro!</h4>
                <span>Preencha os campos corretamente.</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
