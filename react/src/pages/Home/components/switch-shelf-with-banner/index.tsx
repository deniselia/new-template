import React, { Fragment, useState } from "react";
import { useMedia } from "../../../../hooks/useMedia";

import { SliderLayout } from "vtex.slider-layout";
import { ProductSummaryList } from "vtex.product-summary";

import type { ComponentType } from "react";

export interface ProductClickParams {
  position: number;
}

function getOrdinationProp(attribute: "name" | "value") {
  return Object.keys(ORDER_BY_OPTIONS).map(
    (key) => ORDER_BY_OPTIONS[key as keyof typeof ORDER_BY_OPTIONS][attribute]
  );
}

const ORDER_BY_OPTIONS = {
  RELEVANCE: {
    name: "admin/editor.productSummaryList.orderType.relevance",
    value: ""
  },
  TOP_SALE_DESC: {
    name: "admin/editor.productSummaryList.orderType.sales",
    value: "OrderByTopSaleDESC"
  },
  PRICE_DESC: {
    name: "admin/editor.productSummaryList.orderType.priceDesc",
    value: "OrderByPriceDESC"
  },
  PRICE_ASC: {
    name: "admin/editor.productSummaryList.orderType.priceAsc",
    value: "OrderByPriceASC"
  },
  NAME_ASC: {
    name: "admin/editor.productSummaryList.orderType.nameAsc",
    value: "OrderByNameASC"
  },
  NAME_DESC: {
    name: "admin/editor.productSummaryList.orderType.nameDesc",
    value: "OrderByNameDESC"
  },
  RELEASE_DATE_DESC: {
    name: "admin/editor.productSummaryList.orderType.releaseDate",
    value: "OrderByReleaseDateDESC"
  },
  BEST_DISCOUNT_DESC: {
    name: "admin/editor.productSummaryList.orderType.discount",
    value: "OrderByBestDiscountDESC"
  }
};

export type PreferenceType =
  | "FIRST_AVAILABLE"
  | "LAST_AVAILABLE"
  | "PRICE_ASC"
  | "PRICE_DESC";

interface SpecificationFilter {
  id: string;
  value: string;
}

type SwitchShelfWithBannerProps = {
  banner: {
    desktop: {
      img: string;
      alt: string;
    };
    mobile: {
      img: string;
      alt: string;
    };
    position: "left" | "right";
  };
  items: {
    name: string;
    category?: string;
    specificationFilters?: SpecificationFilter[];
    collection?: string;
    orderBy?:
    | ""
    | "OrderByTopSaleDESC"
    | "OrderByPriceDESC"
    | "OrderByPriceASC"
    | "OrderByNameASC"
    | "OrderByNameDESC"
    | "OrderByReleaseDateDESC"
    | "OrderByBestDiscountDESC";
    hideUnavailableItems?: boolean;
    maxItems?: number;
    skusFilter?: "ALL_AVAILABLE" | "ALL" | "FIRST_AVAILABLE";
    installmentCriteria?: "MAX_WITHOUT_INTEREST" | "MAX_WITH_INTEREST";
    listName?: string;
    preferredSKU?: PreferenceType;
    ProductSummary: ComponentType<{ product: any; actionOnClick: any }>;
    actionOnProductClick?: (product: any) => void;
  }[];
  title: string;
  className: string;
};

export const SwithShelfWithBanner: StorefrontFunctionComponent<
  SwitchShelfWithBannerProps
> = ({ banner, items, title, className }) => {
  const [selectedShelf, setSelectedShelf] = useState(
    items.length > 0 ? items[0].name : ""
  );
  const isMobile = useMedia("(max-width: 1024px)");

  return (
    <div className={`switch-shelf-with-banner-content ${className}`}>
      {isMobile && (
        <div className="banner">
          <img
            src={isMobile ? banner.mobile.img : banner.desktop.img}
            alt={isMobile ? banner.mobile.alt : banner.desktop.alt}
          />
        </div>
      )}
      <h2>{title}</h2>
      <nav className="options-nav">
        <ul>
          {items?.map((item) => {
            return (
              <Fragment key={item.name}>
                <li
                  onClick={() => setSelectedShelf(item.name)}
                  className={`${selectedShelf === item.name ? "active" : ""}`}
                >
                  {item.name}
                </li>
              </Fragment>
            );
          })}
        </ul>
      </nav>

      <div className={`bottom-content ${banner.position}`}>
        {!isMobile && (
          <div className="banner">
            <img
              src={isMobile ? banner.mobile.img : banner.desktop.img}
              alt={isMobile ? banner.mobile.alt : banner.desktop.alt}
            />
          </div>
        )}
        <div className="bottom-content-shelf react-tennisbar-shelf">
          <div className="shelf-wrapper">
            {items?.map((item) => {
              if (selectedShelf === item.name) {
                return (
                  <ProductSummaryList
                    {...item}
                    showSponsoredProducts={false}
                    sponsoredCount={0}
                    repeatSponsoredProducts={false}
                  >
                    <SliderLayout
                      itemsPerPage={{ desktop: 2, tablet: 2, phone: 1 }}
                      infinite={false}
                      fullWidth={true}
                    />
                  </ProductSummaryList>

                );
              } else {
                return;
              }
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

SwithShelfWithBanner.schema = {
  title: "admin/editor.productSummaryList.title",
  description: "admin/editor.productSummaryList.description",
  type: "object",
  properties: {
    items: {
      type: "array",
      title: "Items da shelf",
      items: {
        title: "item",
        type: "object",
        properties: {
          name: {
            type: "string",
            default: ""
          },
          category: {
            title: "admin/editor.productSummaryList.category.title",
            description: "admin/editor.productSummaryList.category.description",
            type: "string",
            isLayout: false
          },
          specificationFilters: {
            title: "admin/editor.productSummaryList.specificationFilters.title",
            type: "array",
            items: {
              title:
                "admin/editor.productSummaryList.specificationFilters.item.title",
              type: "object",
              properties: {
                id: {
                  type: "string",
                  title:
                    "admin/editor.productSummaryList.specificationFilters.item.id.title"
                },
                value: {
                  type: "string",
                  title:
                    "admin/editor.productSummaryList.specificationFilters.item.value.title"
                }
              }
            }
          },
          collection: {
            title: "admin/editor.productSummaryList.collection.title",
            type: "string",
            isLayout: false
          },
          orderBy: {
            title: "admin/editor.productSummaryList.orderBy.title",
            type: "string",
            enum: getOrdinationProp("value"),
            enumNames: getOrdinationProp("name"),
            default: ORDER_BY_OPTIONS.RELEVANCE.value,
            isLayout: false
          },
          hideUnavailableItems: {
            title: "admin/editor.productSummaryList.hideUnavailableItems",
            type: "boolean",
            default: false,
            isLayout: false
          },
          maxItems: {
            title: "admin/editor.productSummaryList.maxItems.title",
            type: "number",
            isLayout: false,
            default: 10
          },
          skusFilter: {
            title: "admin/editor.productSummaryList.skusFilter.title",
            description:
              "admin/editor.productSummaryList.skusFilter.description",
            type: "string",
            default: "ALL_AVAILABLE",
            enum: ["ALL_AVAILABLE", "ALL", "FIRST_AVAILABLE"],
            enumNames: [
              "admin/editor.productSummaryList.skusFilter.all-available",
              "admin/editor.productSummaryList.skusFilter.none",
              "admin/editor.productSummaryList.skusFilter.first-available"
            ]
          },
          installmentCriteria: {
            title: "admin/editor.productSummaryList.installmentCriteria.title",
            description:
              "admin/editor.productSummaryList.installmentCriteria.description",
            type: "string",
            default: "MAX_WITHOUT_INTEREST",
            enum: ["MAX_WITHOUT_INTEREST", "MAX_WITH_INTEREST"],
            enumNames: [
              "admin/editor.productSummaryList.installmentCriteria.max-without-interest",
              "admin/editor.productSummaryList.installmentCriteria.max-with-interest"
            ]
          },
          listName: {
            title: "admin/editor.productSummaryList.analyticsListName.title",
            type: "string"
          }
        }
      }
    }
  }
};
