import React, { useState, useEffect } from "react";
import axios from "axios";
const CSS_HANDLES = ["whatsAppWrapper", "whatsAppGroupWrapper"] as const;

import { useCssHandles } from "vtex.css-handles";

export const StoreWhatsApp: StorefrontFunctionComponent<any> = () => {
  const [whatsApp, setWhatsApp] = useState();
  const handles = useCssHandles(CSS_HANDLES);

  useEffect(() => {
    const storeId = window.location.pathname.split("/").pop();
    axios
      .get("/api/dataentities/SM/search?_fields=store_id,whatsapp")
      .then(res => {
        //@ts-ignore
        setWhatsApp(res.data.find(item => item.store_id === storeId))?.whatsapp;
      })
      .catch(err => {
        console.log("err", err);
      });
  }, []);

  return whatsApp ? (
    <div className={handles.whatsAppGroupWrapper}>
      <div className={handles.whatsAppWrapper}>
        <span>
          <a target="_blank" href="">
            {
              //@ts-ignore
              whatsApp.whatsapp
            }
          </a>
        </span>
      </div>
    </div>
  ) : (
    <></>
  );
};
