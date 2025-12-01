import React from "react";

import "./global.css";

import { schema } from "./schema";
import { InstitutionalTitleProps } from "./types";

export const InstitutionalTitle: StorefrontFunctionComponent<InstitutionalTitleProps> =
  ({ title }) => {
    return (
      <section className="institutional__area--title">
        <div className="institutional__container">
          <h1>{title}</h1>
        </div>
      </section>
    );
  };

InstitutionalTitle.schema = schema;
