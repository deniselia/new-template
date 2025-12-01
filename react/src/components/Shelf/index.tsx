import React from "react";

import { ShelfProps } from "./types";

import { schema } from "./schema";

export const Shelf: StorefrontFunctionComponent<ShelfProps> = ({
  VtexShelf,
  title,
  description,
  className
}) => {
  return (
    <section className={`react-tennisbar-shelf ${className}`}>
      <div>
        {title && <h3>{title}</h3>}
        {description && <p>{description}</p>}
      </div>
      {VtexShelf && <VtexShelf />}
    </section>
  );
};

Shelf.schema = schema;
