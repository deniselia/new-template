import React, { useEffect, useState } from "react";
import { useOrderForm } from "vtex.order-manager/OrderForm";

export const FreeDelivery: StorefrontFunctionComponent<{ value: number }> = ({
  value
}) => {
  const { orderForm }: any = useOrderForm();
  const [isFree, setIsFree] = useState(false);
  const [currentValue, setCurretValue] = useState(value);
  useEffect(() => {
    const formatedOrderFormValue = orderForm.value / 100;
    if (formatedOrderFormValue >= value) {
      setIsFree(true);
      setCurretValue(value);
    } else {
      setIsFree(false);
      setCurretValue(eval(`${value - formatedOrderFormValue}`).toFixed(2));
    }
  }, [orderForm]);
  return (
    <div className="free-delivery-wrapper">
      <div className="progress-bar-wrapper">
        <div
          className="progress-bar-content"
          style={{
            width: `${((orderForm.value / 100) * 280) / 200 || 0}px`
          }}
        />
      </div>
      {isFree ? (
        <p className="is-free">
          Você ganhou <strong>FRETE GRÁTIS</strong>
        </p>
      ) : (
        <p className="not-free">
          <strong>FRETE GRÁTIS </strong>- Faltam R$ {currentValue} para ganhar a
          entrega
        </p>
      )}
    </div>
  );
};

FreeDelivery.schema = {
  title: "Frete grátis",
  description: "Valor mínimo para frete grátis",
  type: "object",
  properties: {
    value: {
      title: "Valor mínimo",
      type: "number",
      default: 50
    }
  }
};
