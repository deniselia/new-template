export type ContactUsProps = {
  Title: StorefrontFunctionComponent<any>;
  title: string;
  description: string;
  contacts: contacts;
};

type contacts = {
  title: string;
  sub_title: string;
  description: string;
  contacts: Array<{ title: string; text: string }>;
};
