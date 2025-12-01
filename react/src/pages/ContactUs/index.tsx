import "./global.css";

import React from "react";

import { ContactUsProps } from "./types";
import { schema } from "./schema";

import { FormFaleConosco } from "../../components/FormFaleConosco";

export const ContactUs: StorefrontFunctionComponent<ContactUsProps> = ({
  Title,
  title,
  description,
  contacts
}) => {
  return (
    <main className="contact-page">
      <Title />
      <div className="contact-area">
        <div className="title">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <section className="form">
          <FormFaleConosco blockClass="contact-page-form" />
        </section>
        <section className="contacts">
          <h2 className="title">{contacts.title}</h2>
          <h3 className="sub-title">{contacts.sub_title}</h3>
          <p className="description">{contacts.description}</p>
          <div className="contacts-texts">
            {contacts.contacts.map((item) => {
              return (
                <div className="contacts-data" key={item.title}>
                  <p>{item.title}: </p>
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};

ContactUs.schema = schema;
