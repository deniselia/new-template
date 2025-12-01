import React, { Fragment } from "react";
import { FooterProps, InfosProps, LogosProps } from "./types";
import { footerSchema } from "./schema";
import { useMedia } from "../../hooks/useMedia";
import { Accordion } from "../Accordion";

// import "./global.css"; // importado em styles/vtex.store-components.scss

export const Footer: StorefrontFunctionComponent<FooterProps> = ({
  infos = {} as InfosProps,
  logos = {} as LogosProps,
  copyright
}) => {
  console.log(infos, "/*///*");
  const isMobile = useMedia("(max-width: 1024px)");

  const options = (options: { text: string; link: string }[]) => (
    <ul>
      {options.map((field) => (
        <li key={field.text}>
          <a href={field.link}>
            {field.text.split("\n").map((text) => (
              <React.Fragment key={text}>
                {text} <br />
              </React.Fragment>
            ))}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="onelady-footer">
      <div className="infos">
        <div className="infos-first-block">
          <div className="description-section">
            <figure className="logo">
              <img src={infos.descriptionArea.logo} alt="logo" />
            </figure>
            <p>{infos.descriptionArea.description}</p>
          </div>

          <div className="first-column">
            <div className="footer_item">
              <a href={infos.mahoganyLojas.link}>
                <strong>{infos.mahoganyLojas.displayName}</strong>
              </a>
            </div>

            <div className="footer_item mobile">
              <strong>{infos.aboutUs.title}</strong>

              {isMobile ? (
                <Accordion title={infos.aboutUs.title}>
                  {options(infos.aboutUs.fields)}
                </Accordion>
              ) : (
                <>{options(infos.aboutUs.fields)}</>
              )}
            </div>
          </div>
          <div className="second-column">
            <div className="footer_item mobile">
              <strong>{infos.polices.title}</strong>

              {isMobile ? (
                <Accordion title={infos.polices.title}>
                  {options(infos.polices.fields)}
                </Accordion>
              ) : (
                <>{options(infos.polices.fields)}</>
              )}
            </div>

            <div className="footer_item mobile">
              <strong>{infos.franchiseAndResale.title}</strong>

              {isMobile ? (
                <Accordion title={infos.franchiseAndResale.title}>
                  {options(infos.franchiseAndResale.fields)}
                </Accordion>
              ) : (
                <>{options(infos.franchiseAndResale.fields)}</>
              )}
            </div>
          </div>

          <div className="content-side">
            <div className="footer_item sac">
              <strong>{infos.sac.title}</strong>
              <span>
                <img src="/arquivos/phone-icon.png" alt="phone" />
                {infos.sac.phone}
              </span>
              <span>
                <img src="/arquivos/email-icon.png" alt="phone" />
                {infos.sac.email}
              </span>
              <span>{infos.sac.middleText}</span>
              <div className="chat-content-wrapper">
                <span className="chat-title">{infos.sac.chat.title}</span>
                <span>{infos.sac.chat.description}</span>
              </div>
            </div>
            <div className="footer_item social-media">
              <strong>{infos.socialMedias.title}</strong>
              <div className="sociais-wrapper">
                {infos.socialMedias.items.map((item) => {
                  return (
                    <Fragment key={item.link}>
                      <a href={item.link}>
                        <img src={item.img} alt="" />
                      </a>
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="logos">
          <div className="payment">
            {logos.payment?.map((payment_logo) => (
              <img
                key={payment_logo.url}
                src={payment_logo.url}
                alt={payment_logo.alt}
              />
            ))}
          </div>

          <div className="developers">
            {logos.developers?.map((developer_logo) => (
              <img
                key={developer_logo.url}
                src={developer_logo.url}
                alt={developer_logo.alt}
              />
            ))}
          </div>
        </div>

        <div className="copyright">
          <span>{copyright}</span>
        </div>
      </div>
    </footer>
  );
};

Footer.schema = footerSchema;
