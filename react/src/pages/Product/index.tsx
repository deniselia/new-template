import React, { useContext, useEffect, useState } from "react";
import { schema } from "./schema";
import { ProductProps } from "./types";
import { ProductContext, ProductTypes } from "vtex.product-context";
import { Accordion } from "../../components/Accordion";
import { organizeInstallments } from "../../components/MultiInstallments/hooks/organizeInstallments";
// import { FormattedCurrency } from "vtex.format-currency";
import { useMedia } from "../../hooks/useMedia";
import { SimilarProduct } from "../../components/SimilarProduct";
import { ProductBuyTogether } from "../../components/ProductBuyTogether";
// import { MeasurePdp } from "../../components/MeasurePdp";
// import "./global.css";  // importado em styles/vtex.store-components.scss

export const Product: StorefrontFunctionComponent<ProductProps> = ({
  BreadCrumb,
  ProductImages,
  ProductImagesMobile,
  ProductName,
  MultiInstallments,
  ProductPrice,
  AddToCartButton,
  ShareButton,
  AviseMe,
  WishlistButton,
  Shelf,
  produto_esgotado,
  titleDescription,
  Installments,
  children
}) => {
  const { product, selectedItem } = useContext(
    ProductContext
  ) as ProductTypes.ProductContextState;

  const childrenForRender = children as any;

  const [productProperties, setProductProperties] = useState({
    piramideOftatiova: "",
    beneficios: "",
    palavrasDoPerfumista: ""
  });

  const [shareModalIsOpen, setShareModalIsOpen] = useState(false);
  const description = product?.description;
  const isMobile = useMedia("(max-width: 768px)");
  const installments = organizeInstallments(
    selectedItem?.sellers[0]?.commertialOffer?.Installments
  );
  const productAvailable = selectedItem?.sellers[0]?.commertialOffer
    ?.AvailableQuantity
    ? selectedItem?.sellers[0]?.commertialOffer?.AvailableQuantity > 0
    : false;

  useEffect(() => {
    if (product) {
      setProductProperties((prev) => ({
        ...prev,
        piramideOftatiova: product.properties.find(
          (item) => item.name === "Pirâmide Olfativa"
        )?.values[0] as string,
        beneficios: product.properties.find(
          (item) => item.name === "Benefícios"
        )?.values[0] as string,
        palavrasDoPerfumista: product.properties.find(
          (item) => item.name === "Palavra do Perfumista"
        )?.values[0] as string
      }));
    }
  }, []);

  return (
    <>
      <main className="reactProductPage">
        <div
          className={`modal-share ${shareModalIsOpen && "open"}`}
          onClick={() => setShareModalIsOpen(false)}
        >
          <div
            className="modal-share-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="modal-share-text">compartilhe</span>
            <div className="modal-share-data">
              <ShareButton />
            </div>
            <button
              className="close-share-modal"
              onClick={() => setShareModalIsOpen(false)}
            ></button>
          </div>
        </div>
        <div className="product">
          {isMobile && <BreadCrumb />}
          <section className="productImages">
            {isMobile ? <ProductImagesMobile /> : <ProductImages />}
          </section>
          <section className="productInfo">
            <div>
              {!isMobile && <BreadCrumb />}

              <div className="top-content">
                <div className="product-rating-wrapper">
                  {childrenForRender?.map((child: any) => {
                    if (child.props.id === "product-rating-summary.yourviews") {
                      return child;
                    }
                  })}
                </div>
                <div className="add-list-and-share-wrapper">
                  <div className="share">
                    <WishlistButton />
                    <button
                      className="share-button-area"
                      onClick={() => setShareModalIsOpen(true)}
                    >
                      <img src="/arquivos/icon-share.png" alt="share" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="name-and-share">
                <ProductName />

                {!isMobile && (
                  <p className="product-description">
                    O romantismo e a suavidade da lavanda unem-se à delicadeza
                    do algodão nessa criação inexplicável.
                  </p>
                )}
              </div>

              {productAvailable && (
                <div className="price-container">
                  <ProductPrice />

                  <div className="price-container-installments">
                    <Installments />
                    {installments?.mastercard && <MultiInstallments />}
                  </div>
                </div>
              )}

              <div className="see-more-wrapper">
                <SimilarProduct isShelf={true} />
              </div>
              <div className="buybutton">
                <AddToCartButton />

                {!productAvailable && (
                  <div className="product_unavailable">
                    <div>{produto_esgotado?.title}</div>
                    {produto_esgotado?.description}
                  </div>
                )}

                {AviseMe && <AviseMe />}
              </div>

              <div className="info-products">
                <div className="description">
                  <Accordion title={titleDescription} text={description} />
                  {productProperties.piramideOftatiova && (
                    <Accordion
                      title={"PIRÂMIDE OFTATIVA"}
                      text={productProperties.piramideOftatiova}
                    />
                  )}

                  {productProperties.beneficios && (
                    <Accordion
                      title={"BENEFÍCIOS"}
                      text={productProperties.beneficios}
                    />
                  )}

                  {productProperties.palavrasDoPerfumista && (
                    <Accordion
                      title={"PALAVRA DO PERFUMISTA"}
                      text={productProperties.palavrasDoPerfumista}
                    />
                  )}
                  <Accordion title={"AVALIAÇÃO DOS CLIENTE"}>
                    {childrenForRender?.map((child: any) => {
                      if (child.props.id === "product-reviews.yourviews") {
                        return child;
                      }
                    })}
                  </Accordion>
                </div>
              </div>
            </div>
          </section>
        </div>

        <ProductBuyTogether />
        <div className="shelf">
          <Shelf />
        </div>
      </main>
    </>
  );
};

Product.schema = schema;
