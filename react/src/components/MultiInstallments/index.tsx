import React, { useEffect, useState } from "react";
import { useProduct } from "vtex.product-context";
import { FormattedCurrency } from "vtex.format-currency";
import iconeCartao from "./_icon-cartao.svg";

import "./global.css";
import { organizeInstallments } from "./hooks/organizeInstallments";

type Installments = {
  mastercard: Array<any>;
  pix: Array<any>;
};

const MultiInstallments: StorefrontFunctionComponent = () => {
  const productContextValue = useProduct();
  const [selectedInstallment, setSelectedInstallment] = useState<Installments>(
    {} as Installments
  );
  const [isCreditCardActive, setIsCreditCardActive] = useState(true);
  const [isPixActive, setIsPixActive] = useState(false);
  const [isBoletoActive, setIsboletoActive] = useState(false);

  const boletoPrice = productContextValue?.product?.items[0]?.sellers[0]
    ?.commertialOffer?.Price as number;

  useEffect(() => {
    const installments = organizeInstallments(
      productContextValue?.selectedItem?.sellers[0]?.commertialOffer
        ?.Installments
    );
    setSelectedInstallment(installments);
  }, []);

  function handleSetInstallment(name: "credito" | "boleto" | "pix") {
    setIsPixActive(false);
    setIsboletoActive(false);
    setIsCreditCardActive(false);
    switch (name) {
      case "credito":
        setIsCreditCardActive(true);
        break;
      case "boleto":
        setIsboletoActive(true);
        break;
      case "pix":
        setIsPixActive(true);
        break;
      default:
        break;
    }
  }

  return (
    <div id="multi-installments">
      <div className="lightbox__content" id="lightbox__content">
        <div className="lightbox__header">
          <div className="lightbox__title">Parcelas</div>
        </div>
        <ul className="parcelamento-nav">
          <li
            className={
              "parcelamento-nav__item parcelamento-nav__item-credito" +
              (isCreditCardActive ? " active" : "")
            }
          >
            <button
              className="cartao-de-credito"
              role="button"
              onClick={() => handleSetInstallment("credito")}
            >
              <div className="icone">
                <img src={iconeCartao} alt="icone do cartao de credito" />
              </div>
              Cartão de Crédito
            </button>
          </li>
        </ul>
        <div
          className={
            "other-payment-method other-payment-method-credito" +
            (isCreditCardActive ? " active-div" : "")
          }
          style={{ display: "none" }}
        >
          <ul className="other-payment-method-ul">
            {selectedInstallment.mastercard &&
              selectedInstallment.mastercard.map(
                (installment: any, idx: number) => {
                  return (
                    <li
                      className="other-payment-method-Visa"
                      key={
                        installment.PaymentSystemName.split(
                          " "
                        )[0].toLowerCase() + `${idx}`
                      }
                    >
                      <span>
                        <span> {installment.NumberOfInstallments}x de </span>{" "}
                        <strong>
                          <FormattedCurrency value={installment.Value} />
                        </strong>
                        <span className="other-payment-method-intereset-no">
                          sem juros
                        </span>
                      </span>
                      <em className="total">
                        <FormattedCurrency
                          value={installment.TotalValuePlusInterestRate}
                        />
                      </em>
                    </li>
                  );
                }
              )}
          </ul>
        </div>

        <div
          className={
            "other-payment-method other-payment-method-pix" +
            (isPixActive ? " active-div" : "")
          }
          style={{ display: "none" }}
        >
          <ul className="other-payment-method-ul">
            {selectedInstallment.pix &&
              selectedInstallment.pix.map((installment: any, idx) => {
                return (
                  <li
                    className="other-payment-method-Visa"
                    key={
                      installment.PaymentSystemName.split(
                        " "
                      )[0].toLowerCase() + `${idx}`
                    }
                  >
                    <span>
                      <span> {installment.NumberOfInstallments}x de </span>{" "}
                      <strong>
                        <FormattedCurrency value={installment.Value} />
                      </strong>
                      <span className="other-payment-method-intereset-no">
                        sem juros
                      </span>
                    </span>
                    <em className="total">
                      <FormattedCurrency
                        value={installment.TotalValuePlusInterestRate}
                      />
                    </em>
                  </li>
                );
              })}
          </ul>
        </div>

        <div
          className={
            "other-payment-method other-payment-method-boleto" +
            (isBoletoActive ? " active-div" : "")
          }
          style={{ display: "none" }}
        >
          <ul className="other-payment-method-ul">
            <li className="other-payment-method-Visa">
              <span>
                <span> 1x de </span>{" "}
                <strong>
                  <FormattedCurrency value={boletoPrice} />
                </strong>
                <span className="other-payment-method-intereset-no">
                  sem juros
                </span>
              </span>
              <em className="total">
                <FormattedCurrency value={boletoPrice} />
              </em>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MultiInstallments;
