import React from "react";

import { NotFoundProps } from "./types";
import { schema } from "./schema";

import "./global.css";

export const NotFound: StorefrontFunctionComponent<NotFoundProps> = ({
  SearchBar,
  ShelfLove,
  searchSection,
  SearchName
}) => {
  return (
    <main className="react-tennisbar-notfound">
      <section className="notfound__search-bar">
        <div className="notfound__search-bar--content">
          <div
            className={`notfound__search-bar--title ${
              searchSection.sub_title && "search"
            }`}
          >
            <h3>{searchSection.title}</h3>
          </div>

          {SearchName && (
            <div className="notfound__search-bar--name">"{<SearchName />}"</div>
          )}
          {searchSection.sub_title && (
            <h4 className="notfound__search-bar--sub-title">
              {searchSection.sub_title}
            </h4>
          )}

          <SearchBar />
        </div>
      </section>

      <section className="notfound__shelf">
        <div className="notfound__shelf--content">
          <ShelfLove />
        </div>
      </section>
    </main>
  );
};

NotFound.schema = schema;
