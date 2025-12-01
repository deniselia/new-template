import { waitForElement } from "./waitForElement";

export function updateSkuColorCatalog(containerRef: string) {
  waitForElement(containerRef, () => {
    const container = document.querySelector(containerRef);

    if (container) {
      const skus = container.querySelectorAll(".vtex-search-result-3-x-filterItem");

      skus.forEach(sku => {
        sku?.classList.toString().split(" ").forEach(classe => {
          if (classe.includes("filterItem--") && !classe.includes("selected")) {
            const cor = classe.split("--");
            const color = sku.querySelector(".vtex-checkbox__container");
            const label = sku.querySelector(".vtex-checkbox__label");

            if (cor[2]) {
              if (cor.length > 3) {
                color?.setAttribute("style", `background: linear-gradient(135deg, #${cor[2]} 49.5%, #${cor[3]} 50%) content-box !important;width: 24px;height: 24px;`);
              } else {
                color?.setAttribute("style", `background-color: #${cor[2]};width: 24px;height: 24px;`);
              }

              if (label) {
                label?.setAttribute("style", `display:none`);
              }
            }
          }
        });
      });
    }
  });
}

