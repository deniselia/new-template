import React from "react";

import { InstitutionalProps } from "./types";

import { schema } from "./schema";

import "./global.css";

export const Institutional: StorefrontFunctionComponent<InstitutionalProps> = ({
  Title,
  Menu,
  Text,
  children
}) => {
  return (
    <main className="institutional">
      <Title />

      <div className="institutional-body">
        <div className="menu-wrapper">
          <Menu />
        </div>

        <div className="content">
          <Text />
          {children}
        </div>
      </div>
    </main>
  );
};

Institutional.schema = schema;
