import { IError } from "./IError";

export interface IValidator {
  handler(value: any): IError;
}
