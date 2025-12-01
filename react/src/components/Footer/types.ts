interface InfoData {
  title: string;
  fields: Array<{
    text: string;
    link: string;
  }>;
}

interface AboutProps extends InfoData {}

interface SacProps extends InfoData {
  phone: string;
  email: string;
  middleText: string;
  chat: {
    title: string;
    description: string;
  };
}

type SocialMedias = {
  title: string;
  items: {
    img: string;
    link: string;
  }[];
};
type MahoganyLojasProps = {
  displayName: string;
  link: string;
};

type DescriptionAreaProps = {
  logo: string;
  description: string;
};

export interface InfosProps {
  descriptionArea: DescriptionAreaProps;
  mahoganyLojas: MahoganyLojasProps;
  aboutUs: AboutProps;
  polices: AboutProps;
  franchiseAndResale: AboutProps;
  socialMedias: SocialMedias;
  sac: SacProps;
}

export interface LogosProps {
  payment: Array<{
    url: string;
    alt: string;
  }>;
  developers: Array<{
    url: string;
    alt: string;
  }>;
}

export interface FooterProps {
  infos?: InfosProps;
  logos: LogosProps;
  copyright: string;
}
