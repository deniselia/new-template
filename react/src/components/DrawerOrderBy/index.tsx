import React, { useState, useEffect } from "react";
//@ts-ignore
import { DrawerContext, DrawerCloseButton } from "vtex.store-drawer";
import { useMedia } from "../../hooks/useMedia";

export const DrawerOrderBy: StorefrontFunctionComponent<{}> = () => {
  const { useDrawer } = DrawerContext;
  const { close } = useDrawer();
  const [selected, setSelected] = useState(false);
  const isMobile = useMedia("(max-width: 1024px)");

  useEffect(() => {
    const options = document.querySelectorAll(
      ".vtex-search-result-3-x-orderByOptionsContainer .vtex-search-result-3-x-orderByOptionItem"
    );

    if (options) {
      options.forEach((option) => {
        option.addEventListener("click", () => {
          setSelected(true);
        });
      });
    }
  }, [isMobile]);

  useEffect(() => {
    if (selected) {
      close();
      setSelected(false);
    }
  }, [selected]);

  return (
    <>
      <DrawerCloseButton />
    </>
  );
};
