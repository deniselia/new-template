import React, { FormEvent, useEffect, useState } from "react";
import { schema } from "./schema";
import "./global.css";
import Custom from "../CustomInput";
import { fieldState, fieldsValidate } from "./fieldState";

type FormSejaUmFranqueado = {
  title: string;
  text: string;
};

export const FormSejaUmFranqueado: StorefrontFunctionComponent<
  FormSejaUmFranqueado
> = ({ title, text }) => {
  const [fields, setFields] = useState(fieldState);

  useEffect(() => validate("marcasQueTrabalha"), [fields.marcasQueTrabalha]);
  useEffect(() => validate("cnpj"), [fields.cnpj]);
  useEffect(() => validate("instagram"), [fields.instagram]);
  useEffect(() => validate("razaoSocial"), [fields.razaoSocial]);
  useEffect(() => validate("endereco"), [fields.endereco]);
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
        !!old.enderecoError.error ||
        !!old.cnpjError.error ||
        !!old.marcasQueTrabalhaError.error ||
        !!old.razaoSocialError.error ||
        !!old.instagramError.error
    }));
  }

  function setNewValueInInput(
    fieldName: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const { value } = event.target;
    setFields((old) => ({ ...old, [fieldName]: value }));
  }

  function resetLoginState() {
    setFields(fieldState);
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fields.formError) {
      const url = "/api/dataentities/TC/documents";
      const options = {
        method: "POST",
        headers: {
          Accept: "application/vnd.vtex.ds.v10+json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          cnpj: fields.cnpj.value,
          endereco: fields.endereco.value,
          instagram: fields.instagram.value,
          marcasQueTrabalha: fields.marcasQueTrabalha.value,
          razaoSocial: fields.razaoSocial.value
        })
      };

      fetch(url, options)
        .then((res) => res.json())
        .then((response: any) => {
          const attachmentUrl = `/api/dataentities/TC/documents/${response.DocumentId}/anexo/attachments`;

          const formdata = new FormData();
          const requestOptions: RequestInit = {
            method: "POST",
            body: formdata,
            redirect: "follow"
          };

          fetch(attachmentUrl, requestOptions)
            .then(() => {
              alert(
                "Inscrição concluída com sucesso, agora é só aguardar o nosso contato."
              );
              resetLoginState();
            })
            .catch((_) => {
              alert(
                "Houve algum erro ao tentar se inscrever, tente novamente em alguns minutos."
              );
            });
        })
        .catch((_) => {
          alert(
            "Houve algum erro ao tentar se inscrever, tente novamente em alguns minutos."
          );
        });
    }
  };

  return (
    <section className="seja-um-franqueado-form">
      <div className="content">
        <div className="header">
          <h1>{title}</h1>
          <p>{text}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="inputs">
            <Custom.Input
              name="razaoSocial"
              label="Razão Social*"
              placeholder="Digite aqui"
              value={fields.razaoSocial}
              error={fields.razaoSocialError.error}
              errorMessage={fields.razaoSocialError.errorMessage}
              onChange={(e) => setNewValueInInput("razaoSocial", e)}
              onBlur={() => validate("razaoSocial")}
              classStyles="input-seja-um-franqueado"
            />

            <Custom.Input
              name="instagram"
              label="Instagram"
              error={fields.instagramError.error}
              errorMessage={fields.instagramError.errorMessage}
              placeholder="Digite aqui"
              value={fields.instagram}
              onChange={(e) => setNewValueInInput("instagram", e)}
              onBlur={() => validate("instagram")}
              classStyles="input-seja-um-franqueado"
            />

            <Custom.Input
              name="endereco"
              label="Endereço*"
              error={fields.enderecoError.error}
              errorMessage={fields.enderecoError.errorMessage}
              value={fields.endereco}
              placeholder="Digite aqui"
              onChange={(e) => setNewValueInInput("endereco", e)}
              onBlur={() => validate("endereco")}
              classStyles="input-seja-um-franqueado"
            />

            <Custom.Input
              name="cnpj"
              label="CNPJ*"
              error={fields.cnpjError.error}
              errorMessage={fields.cnpjError.errorMessage}
              value={fields.cnpj}
              placeholder="Digite algo aqui"
              onChange={(e) => setNewValueInInput("cnpj", e)}
              onBlur={() => validate("cnpj")}
              classStyles="input-seja-um-franqueado"
            />

            <Custom.Input
              name="marcasQueTrabalha"
              label="Marcas que Trabalha"
              error={fields.marcasQueTrabalhaError.error}
              errorMessage={fields.marcasQueTrabalhaError.errorMessage}
              value={fields.marcasQueTrabalha}
              placeholder="Digite aqui"
              onChange={(e) => setNewValueInInput("marcasQueTrabalha", e)}
              onBlur={() => validate("marcasQueTrabalha")}
              classStyles="input-seja-um-franqueado"
            />
          </div>

          {fields.formError ? (
            <div className={"submit-button error"}>
              <button type="button">ENVIAR</button>
            </div>
          ) : (
            <div className={"submit-button"}>
              <button type="submit">ENVIAR</button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

FormSejaUmFranqueado.schema = schema;
