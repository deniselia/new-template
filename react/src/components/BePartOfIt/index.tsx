import React from "react";

type BePartOfItProps = {
  banner: {
    img: string;
  };
  title: string;
  description: string;
  link: string;
};

function fakeRichText(description: string) {
  const splitedDescription = description.split(".");
  splitedDescription[0] += "</br>";
  return splitedDescription.join("");
}
export const BePartOfIt: StorefrontFunctionComponent<BePartOfItProps> = ({
  banner,
  description,
  link,
  title
}) => {
  console.log(banner, description, link, title);
  return (
    <div className="be-part-of-it-content">
      <div className="banner-wrapper">
        <figure>
          <img src={banner.img} alt="left-banner" />
        </figure>
      </div>
      <div className="description-content">
        <div className="inner-content">
          <h2>{title}</h2>
          <p
            dangerouslySetInnerHTML={{ __html: fakeRichText(description) }}
          ></p>
          <button>
            <a href={link}>SAIBA MAIS </a>
          </button>
        </div>
      </div>
    </div>
  );
};
