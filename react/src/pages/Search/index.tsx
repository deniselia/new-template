import React, { useEffect, useState } from "react";
import { schema } from "./schema";

import { SearchProps } from "./types";
import { useMedia } from "../../hooks/useMedia";
// import './global.css'; // importado em styles/vtex.store-components.scss

//@ts-ignore
import { useRuntime } from "vtex.render-runtime";

export const Search: StorefrontFunctionComponent<SearchProps> = ({
  ExtraText,
  SearchTitle,
  // FilterColorWrapper,
  TotalProducts,
  OrderBy,
  Filter,
  ProductList,
  BreadCrumb,
  SearchMore,
  SearchBanner,
  OrderByMobile
}) => {
  // const isMobile = useMedia("(max-width: 1024px)");
  const isFullHd = useMedia("(min-width: 1800px)");
  const runtime = useRuntime();
  const isMobile = useMedia("(max-width: 1024px)");
  const verifyCategoryExist = runtime.page === "store.search";
  const verifyDepartamentExist = runtime.page == "store.search#department";

  const [quantFilters, setQuantFilters] = useState(`q0`);

  const link = runtime.route.canonicalPath.split("/")[1];

  useEffect(() => {
    setTimeout(() => {
      const quantEl = document.querySelectorAll(
        ".vtex-search-result-3-x-filter__container"
      );

      if (quantEl) {
        let quant = 1;
        quantEl.forEach((item) => {
          const { display } = window.getComputedStyle(item);

          if (
            item.className.includes(
              "vtex-search-result-3-x-filter__container--selectedFilters"
            ) ||
            display == "none"
          ) {
            quant++;
          }
        });
        setQuantFilters(`q${quantEl.length - quant}`);
      }
    }, 2000);
  }, []);
  
  return (
    <div className="reactSearchPage">
      {verifyDepartamentExist && <SearchBanner />}

      <section className="banner">
        {SearchTitle && (
          <div
            className={`search-wrapper ${
              !verifyCategoryExist ? "category" : "search"
            }`}
          >
            <SearchTitle />
          </div>
        )}
      </section>

      <section className="products">
        <div className="top-content">
          <div className="filters">
            <div
              className={`filter-wrapper ${quantFilters}-length ${
                Number(quantFilters.split("")[1]) > 4 && "is-more"
              } dp${runtime.route.params.id || 0} `}
            >
              <div className="filter-content">
                <Filter />
                <div className="clear-filters">
                  <a href={`/${link}`}>Limpar filtros</a>
                </div>
              </div>
              {!isMobile && !isFullHd && (
                <div className="filters-order-wrapper">
                  <TotalProducts />
                  <OrderBy />
                </div>
              )}
            </div>

            {isFullHd && (
              <div className="filters-order-wrapper">
                {!isMobile && <TotalProducts />}

                {isMobile ? (
                  <div className="order">
                    <OrderByMobile />{" "}
                  </div>
                ) : (
                  <OrderBy />
                )}
              </div>
            )}

            {isMobile && (
              <div className="filters-order-wrapper">
                <div className="order">
                  <OrderByMobile />
                </div>
              </div>
            )}
          </div>
          <BreadCrumb />
        </div>

        <div className="product_list">
          <ProductList />
          <SearchMore />
        </div>
      </section>
      <div className="extra-text">{ExtraText && <ExtraText />}</div>
    </div>
  );
};

Search.schema = schema;
