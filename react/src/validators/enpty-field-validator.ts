import { IValidator } from "./IValidator";

export const enptyFieldValidator: IValidator = {
  handler(value: string) {
    const tratedValue = value.trim();
    if (!tratedValue) {
      return {
        error: true,
        errorMessage: "Campo obrigatório*"
      };
    }
    return {
      error: false,
      errorMessage: ""
    };
  }
};
