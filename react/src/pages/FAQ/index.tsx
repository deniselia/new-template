import React from "react";

import { FAQProps } from "./types";

import "./global.css";
import { Question } from "./components/question";
import { schema } from "./schema";

export const FAQ: StorefrontFunctionComponent<FAQProps> = ({
  Title,
  Menu,
  questions
}) => {
  return (
    <main className="faq">
      <Title />

      <div className="menu-wrapper">
        <Menu />
      </div>

      <div className="faq-body">
        <section className="faq-content">
          {questions.map((item) => {
            return (
              <div className="question-content" key={item.title}>
                <Question
                  title={item.title}
                  anwser={item.answer}
                  key={item.title}
                />
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
};

FAQ.schema = schema;
