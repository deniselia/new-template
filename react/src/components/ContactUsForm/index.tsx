import React from 'react'

import { ContactUsFormProps } from "./types";
import { schema } from './schema';

import "./global.css"

export const ContactUsForm: StorefrontFunctionComponent<ContactUsFormProps> = ({
  Form,
  FormEN,
  InputName,
  InputNameEN,
  InputPhone,
  InputPhoneEN,
  InputEmail,
  InputEmailEN,
  Message,
  MessageEN,
  Reminder,
  ReminderEN,
  SubmitButton,
  SubmitButtonEN,
  changeLanguage
}) => {
  return (
    <>
      {changeLanguage ? (
        <FormEN>
          <div className="contact__field--grid">
            <InputNameEN />
            <InputPhoneEN />
            <InputEmailEN />
          </div>

          <div className="contact__field--full">
            <MessageEN />
          </div>

          <div className="contact__field--footer">
            <ReminderEN />
            <SubmitButtonEN />
          </div>
        </FormEN>
      ) : (
        <Form>
          <div className="contact__field--grid">
            <InputName />
            <InputPhone />
            <InputEmail />
          </div>

          <div className="contact__field--full">
            <Message />
          </div>

          <div className="contact__field--footer">
            <Reminder />
            <SubmitButton />
          </div>
        </Form>
      )}
    </>
  )
}

ContactUsForm.schema = schema;
