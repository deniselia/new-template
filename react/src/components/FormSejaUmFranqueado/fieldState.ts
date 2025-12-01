// import { compositionValidator } from "../../validators/composition-validator";
import { enptyFieldValidator } from "../../validators/enpty-field-validator";

export const fieldState: { [key: string]: any } = {
  razaoSocial: "",
  razaoSocialError: {
    error: true,
    errorMessage: ""
  },
  instagram: "",
  instagramError: {
    error: true,
    errorMessage: ""
  },
  endereco: "",
  enderecoError: {
    error: true,
    errorMessage: ""
  },
  cnpj: "",
  cnpjError: {
    error: true,
    errorMessage: ""
  },
  marcasQueTrabalha: "",
  marcasQueTrabalhaError: {
    error: true,
    errorMessage: ""
  },
  formError: true
};

export const fieldsValidate: { [key: string]: any } = {
  razaoSocial: {
    validate: (value: string) => enptyFieldValidator.handler(value)
  },
  endereco: {
    validate: (value: string) => enptyFieldValidator.handler(value)
  },
  cnpj: {
    validate: (value: string) => enptyFieldValidator.handler(value)
  },
  instagram: {
    validate: (value: string) => enptyFieldValidator.handler(value)
  },
  marcasQueTrabalha: {
    validate: (value: string) => enptyFieldValidator.handler(value)
  }
};
