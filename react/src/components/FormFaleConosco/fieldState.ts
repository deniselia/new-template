// import { compositionValidator } from "../../validators/composition-validator";
import { enptyFieldValidator } from "../../validators/enpty-field-validator";

export const fieldState: { [key: string]: any } = {
  fullName: "",
  fullNameError: {
    error: true,
    errorMessage: ""
  },
  phone: "",
  phoneError: {
    error: true,
    errorMessage: ""
  },
  email: "",
  emailError: {
    error: true,
    errorMessage: ""
  },
  message: "",
  messageError: {
    error: true,
    errorMessage: ""
  },
  formError: true
};

export const fieldsValidate: { [key: string]: any } = {
  fullName: {
    validate: (value: string) => enptyFieldValidator.handler(value)
  },
  email: {
    validate: (value: string) => enptyFieldValidator.handler(value)
  },
  message: {
    validate: (value: string) => enptyFieldValidator.handler(value)
  },
  phone: {
    validate: (value: string) => enptyFieldValidator.handler(value)
  }
};
