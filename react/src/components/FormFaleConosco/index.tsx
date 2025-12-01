import React, { useState, useEffect } from "react";
import Custom from "../CustomInput";
import { fieldState } from "./fieldState";
import { fieldsValidate } from "./fieldState";
import "./global.css";
import { FormFaleConoscoProps } from "./types";

export const FormFaleConosco: StorefrontFunctionComponent<
  FormFaleConoscoProps
> = ({ blockClass }) => {
  const [fields, setFields] = useState(fieldState);

  useEffect(() => validate("fullName"), [fields.fullName]);
  useEffect(() => validate("phone"), [fields.phone]);
  useEffect(() => validate("email"), [fields.email]);
  useEffect(() => validate("message"), [fields.message]);
  useEffect(() => resetLoginState(), []);

  function validate(fieldName: string) {
    setFields((old) => ({
      ...old,
      [`${fieldName}Error`]: fieldsValidate[fieldName].validate(
        fields[fieldName]
      )
    }));

    setFields((old) => ({
      ...old,
      formError:
        old.fullNameError.error ||
        old.phoneError.error ||
        old.emailError.error ||
        old.messageError.error
    }));
  }

  function setNewValueInInput(
    fieldName: string,
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { value } = event.target;
    setFields((old) => ({ ...old, [fieldName]: value }));
  }

  function resetLoginState() {
    setFields(fieldState);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fields.formError) {
      const url = "/api/dataentities/FC/documents";
      const options = {
        method: "POST",
        headers: {
          Accept: "application/vnd.vtex.ds.v10+json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: fields.fullName,
          phone: fields.phone,
          email: fields.email,
          message: fields.message
        })
      };

      try {
        const response = await fetch(url, options);

        const data = await response.json();

        console.log(data);

        if (response.ok) {
          resetLoginState();

          alert(
            "Informações enviada com sucesso, agora é só aguardar o nosso contato."
          );
        }
      } catch (error) {
        alert("Houve algum erro, tente novamente em alguns minutos.");
        console.error("error:" + error);
      }
    }
  };

  return (
    <div className={`form-fale-conosco ${blockClass}`}>
      <form onSubmit={handleSubmit}>
        <div className="inputs">
          <Custom.Input
            name="name"
            id="name"
            label="Nome completo*"
            placeholder="Digite seu nome"
            error={fields.fullNameError.error}
            errorMessage={fields.fullNameError.errorMessage}
            value={fields.fullName}
            onChange={(e) => {
              setNewValueInInput("fullName", e);
            }}
            onBlur={() => validate("fullName")}
            classStyles="input-form-fale-conosco"
          />

          <Custom.Input
            name="phone"
            id="phone"
            label="Telefone*"
            placeholder="Digite seu nome"
            error={fields.phoneError.error}
            errorMessage={fields.phoneError.errorMessage}
            value={fields.phone}
            onChange={(e) => {
              setNewValueInInput("phone", e);
            }}
            onBlur={() => validate("phone")}
            classStyles="input-form-fale-conosco"
          />

          <Custom.Input
            name="email"
            id="email"
            label="E-mail*"
            placeholder="Digite seu e-mail"
            error={fields.emailError.error}
            errorMessage={fields.emailError.errorMessage}
            value={fields.email}
            onChange={(e) => {
              setNewValueInInput("email", e);
            }}
            onBlur={() => validate("email")}
            classStyles="input-form-fale-conosco"
          />

          <Custom.Textarea
            name="message"
            id="message"
            label="Mensagem*"
            placeholder="Digite aqui"
            error={fields.messageError.error}
            errorMessage={fields.messageError.errorMessage}
            value={fields.message}
            onChange={(e) => {
              setNewValueInInput("message", e);
            }}
            onBlur={() => validate("message")}
            classStyles="input-form-fale-conosco textarea-element"
          />
        </div>

        <div className="form-footer">
          <span>*Dados obrigatórios</span>
          {fields.formError ? (
            <div className={"submit-button error"}>
              <button type="button" disabled>
                ENVIAR
              </button>
            </div>
          ) : (
            <div className={"submit-button"}>
              <button type="submit">ENVIAR</button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
