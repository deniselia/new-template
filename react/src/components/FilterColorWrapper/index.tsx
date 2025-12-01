import React, { useEffect } from 'react';
import { useSearchPage } from 'vtex.search-page-context/SearchPageContext'
import { useMedia } from '../../hooks/useMedia';
import { updateSkuColorCatalog } from '../../utils/updateSkuColor';
import { waitForElement } from '../../utils/waitForElement';

export const FilterColorWrapper: StorefrontFunctionComponent<any> = () => {
  const { searchQuery } = useSearchPage();
  const isMobile = useMedia("(max-width: 768px)");

  useEffect(() => {
    updateSkuColorCatalog(".vtex-search-result-3-x-filter__container--cor");
    updateSkuColorCatalog(".vtex-search-result-3-x-filterTemplateOverflow");

    waitForElement(".vtex-search-result-3-x-galleryTitle--layout", () => {
      const pageTitle = document.querySelector(".vtex-search-result-3-x-galleryTitle--layout") as HTMLElement;

      if (pageTitle) {
        pageTitle.innerText = pageTitle.innerText.split("#")[0].replace("-", "").replace("_", " ");
        pageTitle.setAttribute("style", "display: block");
      }
    });

    waitForElement(".vtex-breadcrumb-1-x-link", () => {
      const breadcumb = document.querySelectorAll(".vtex-breadcrumb-1-x-link");

      if (breadcumb) {
        breadcumb.forEach((text) => {
          const element = text as HTMLElement;
          element.innerText = element.innerText.split("#")[0].replace("-", "").replace("_", " ");
        })
      }
    });

  }, [searchQuery]);

  useEffect(() => {
    waitForElement(".vtex-search-result-3-x-accordionFilterOpen--cor", () => {
      const filters = document.querySelectorAll(".vtex-checkbox__label");

      filters.forEach(filter => {
        const element = filter as HTMLElement;
        element.innerText = element.innerText.split("#")[0].replace("-", "").replace("_", " ");
      });
    })
  }, [searchQuery, isMobile]);

  return <></>;
}
