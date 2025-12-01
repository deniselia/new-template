//@ts-ignore
/* eslint-disable vtex/prefer-early-return */
/* eslint-disable padding-line-between-statements */
/* eslint-disable no-restricted-imports */
/* eslint-disable no-console */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */

import React, { useState, useEffect, useRef } from "react";
import { injectIntl, FormattedMessage } from "react-intl";
import { graphql, useLazyQuery } from "react-apollo";
import { flowRight as compose } from "lodash";
import { Spinner } from "vtex.styleguide";
import { useCssHandles } from "vtex.css-handles";
import axios from "axios";
import ORDER_FORM from "./queries/orderForm.gql";
import GET_STORES from "./queries/getStores.gql";
import GOOGLE_KEYS from "./queries/GetGoogleMapsKey.graphql";
import Listing from "./components/Listing";
import Pinpoints from "./components/Pinpoints";

// type WhatsAppsProps = {
//   store_id: string;
//   whatsapp: string;
// };
const CSS_HANDLES = [
  "containerMap",
  "storesListCol",
  "storesList",
  "storesMapCol",
  "noResults",
  "listingMapContainer",
  "loadAll",
  "filterArea"
] as const;

type AvailableStatesAndCityProps = {
  states: Array<string>;
  cities: Array<string>;
  types: Array<string>;
};
const StoreList = ({
  //@ts-ignore
  orderForm: { called: ofCalled, loading: ofLoading, orderForm: ofData },
  //@ts-ignore
  googleMapsKeys,
  //@ts-ignore
  filterByTag,
  //@ts-ignore
  icon,
  //@ts-ignore
  iconWidth,
  //@ts-ignore
  iconHeight,
  //@ts-ignore
  zoom,
  //@ts-ignore
  lat,
  //@ts-ignore
  long
}) => {
  const [getStores, { data, loading, called, error }] = useLazyQuery(
    GET_STORES,
    {
      fetchPolicy: "cache-first"
    }
  );

  const [rootStores, setRootStores] = useState({});
  const [storesData, setStoresData] = useState({});
  const [availableStates, setAvailableStates] =
    useState<AvailableStatesAndCityProps>();
  // const [whatsApps, setWhatsApps] = useState<WhatsAppsProps[]>([]);

  const selectRefType = useRef<HTMLSelectElement>(null);
  const selectRefState = useRef<HTMLSelectElement>(null);
  const selectRefCity = useRef<HTMLSelectElement>(null);

  const [state, setState] = useState({
    strikes: 0,
    allLoaded: false,
    center: null,
    zoom: zoom || 10
  });

  const handles = useCssHandles(CSS_HANDLES);

  const loadAll = () => {
    setState({
      ...state,
      allLoaded: true
    });
    getStores({
      variables: {
        latitude: lat,
        longitude: long,
        filterByTag: lat && long ? null : filterByTag
      }
    });

    setStoresData(rootStores);
  };

  useEffect(() => {
    state.strikes < 4 && loadAll();
  }, [state.strikes]);

  // function filterStoresByState(stateName: string) {}

  useEffect(() => {
    if (
      ofData?.shippingData?.address?.postalCode &&
      ofData?.shippingData?.address?.postalCode?.indexOf("*") === -1
    ) {
      const [longitude, latitude] = ofData?.shippingData.address.geoCoordinates;

      getStores({
        variables: {
          latitude,
          longitude,
          filterByTag
        }
      });
    } else if (!loading && called && error && !state.allLoaded) {
      state.strikes < 4 &&
        setState((prev) => ({
          ...prev,
          strikes: ++prev.strikes
        }));
    }
  }, [ofData, ofCalled, ofLoading]);

  useEffect(() => {
    //@ts-ignore
    if (rootStores?.getStores) {
      //@ts-ignore
      setStoresData(rootStores);
      const states = [
        ...new Set(
          //@ts-ignore
          rootStores.getStores.items.map((item: any) => item.address.state)
        )
      ];

      const cities = [
        ...new Set(
          //@ts-ignore
          rootStores.getStores.items.map((item: any) => item.address.city)
        )
      ];
      const types = [
        ...new Set(
          //@ts-ignore
          rootStores.getStores.items.map((item: any) => item.typeLoja)
        )
      ];
      setAvailableStates({
        states: states as Array<string>,
        cities: cities as Array<string>,
        types: types as Array<string>
      });
    }
  }, [rootStores]);

  useEffect(() => {
    //@ts-ignore
    if (rootStores?.getStores && storesData) {
      const [firstResult] = data.getStores.items;

      const { latitude, longitude } = firstResult.address.location;

      const center = ofData?.shippingData?.address?.geoCoordinates ?? [
        longitude || long,
        latitude || lat
      ];
      handleCenter(center);
    }
  }, [storesData]);

  useEffect(() => {
    axios
      .get("/api/dataentities/SM/search?_fields=store_id,whatsapp,store_type")
      .then((res) => {
        // setWhatsApps(res.data);
        //@ts-ignore
        // console.log("see res:", res);
        if (data?.getStores) {
          setRootStores({
            getStores: {
              //@ts-ignore
              items: data.getStores.items.map((item: any) => ({
                ...item,
                //@ts-ignore
                whatsapp: res.data.find((store) => store.store_id === item.id)
                  ?.whatsapp,
                //@ts-ignore
                typeLoja: res.data.find((store) => store.store_id == item.id)
                  ?.store_type
              }))
            }
          });
        }
      })
      .catch((err) => {
        console.log("err", err);
      });
  }, [data]);

  const handleCenter = (center: any) => {
    setState({
      ...state,
      center
    });
  };

  function selectNewState() {
    const cityValue = selectRefCity.current?.value;
    const state = selectRefState.current?.value;
    const type = selectRefType.current?.value;
    setStoresData((prev) => ({
      ...prev,
      getStores: {
        //@ts-ignore
        items: rootStores.getStores.items.filter(
          //@ts-ignore
          (item) =>
            item.address.state == state &&
            item.address.city == cityValue &&
            item.typeLoja == type
        )
      }
    }));
  }

  if (called) {
    if (!loading && !!data && data.getStores.items.length === 0) {
      state.strikes < 4 &&
        setState((prev) => ({
          ...prev,
          strikes: ++prev.strikes
        }));
    }

    if (!state.center && data?.getStores?.items.length) {
      const [firstResult] = data.getStores.items;

      const { latitude, longitude } = firstResult.address.location;

      const center = ofData?.shippingData?.address?.geoCoordinates ?? [
        longitude || long,
        latitude || lat
      ];

      handleCenter(center);
    }

    const stores =
      //@ts-ignore
      storesData?.getStores?.items.sort((a: any, b: any) =>
        a.name.localeCompare(b.name)
      ) ?? [];

    return (
      <div className={`flex flex-row ${handles.containerMap}`}>
        <div className={`flex-col w-30 ${handles.storesListCol}`}>
          {loading && <Spinner />}
          {!loading && !!storesData && stores.length > 0 && (
            <div className={`overflow-auto h-100 ${handles.storesList}`}>
              <div className={handles.filterArea}>
                <div className="selectTypeFilterArea">
                  <div className="selectTypeFilterSelect">
                    <span>Selecione um estado</span>
                    <select name="states" id="states" ref={selectRefState}>
                      <option value="" selected disabled hidden>
                        Selecione
                      </option>
                      {availableStates?.states.map((state) => {
                        return <option value={state}>{state}</option>;
                      })}
                    </select>
                  </div>

                  <div className="selectTypeFilterSelect">
                    <span>Selecione uma cidade</span>
                    <select name="city" id="city" ref={selectRefCity}>
                      <option value="" selected disabled hidden>
                        Selecione
                      </option>
                      {availableStates?.cities.map((state) => {
                        return <option value={state}>{state}</option>;
                      })}
                    </select>
                  </div>

                  <div className="selectTypeFilterSelect">
                    <span>Escolha o tipo de loja</span>
                    <select name="type" id="type" ref={selectRefType}>
                      <option value="" selected disabled hidden>
                        Selecione
                      </option>

                      {availableStates?.types.map((type) => {
                        return <option value={type}>{type}</option>;
                      })}
                    </select>
                  </div>
                </div>
                <button onClick={selectNewState}>PROCURAR</button>
              </div>
              <Listing items={stores} onChangeCenter={handleCenter} />
              {state.allLoaded && (
                <span
                  className={`mt2 link c-link underline-hover pointer ${handles.loadAll}`}
                  onClick={() => {
                    loadAll();
                  }}
                >
                  <FormattedMessage id="store/load-all" />
                </span>
              )}
            </div>
          )}
          {!loading && !!storesData && stores.length === 0 && (
            <div className={handles.noResults}>
              <h3>
                <FormattedMessage id="store/none-stores" />
              </h3>
              <span
                className={`mt2 link c-link underline-hover pointer ${handles.loadAll}`}
                onClick={() => {
                  loadAll();
                }}
              >
                <FormattedMessage id="store/load-all" />
              </span>
            </div>
          )}
        </div>
        <div className={`flex-col w-70 ${handles.storesMapCol}`}>
          {!loading &&
            !!storesData &&
            stores.length > 0 &&
            googleMapsKeys?.logistics?.googleMapsKey && (
              <Pinpoints
                apiKey={googleMapsKeys.logistics.googleMapsKey}
                className={handles.listingMapContainer}
                //@ts-ignore
                items={storesData.getStores.items}
                zoom={state.zoom}
                center={state.center}
                icon={icon}
                iconWidth={iconWidth}
                iconHeight={iconHeight}
              />
            )}
        </div>
      </div>
    );
  }

  return null;
};

export default injectIntl(
  //@ts-ignore
  compose(
    graphql(ORDER_FORM, {
      name: "orderForm",
      options: {
        ssr: false
      }
    }),
    graphql(GOOGLE_KEYS, {
      name: "googleMapsKeys",
      options: {
        ssr: false
      }
    })
    //@ts-ignore
  )(StoreList)
);
